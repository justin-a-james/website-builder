import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { InquiryModal } from '@/components/site/inquiry-modal';
import { sendInquiry } from '@/lib/inquiry';

vi.mock('@/lib/inquiry', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/inquiry')>();
  return { ...actual, sendInquiry: vi.fn() };
});

afterEach(() => { cleanup(); vi.clearAllMocks(); document.body.style.overflow = ''; });
const open = (initialNotes?: string) => render(<InquiryModal onClose={vi.fn()} onRestoreFocus={vi.fn()} {...(initialNotes ? { initialNotes } : {})} />);
const submit = () => fireEvent.click(screen.getByRole('button', { name: 'Send inquiry' }));
const fill = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

describe('Accessible inquiry behavior', () => {
  it('focuses the heading and restores the previous body overflow on unmount', () => {
    document.body.style.overflow = 'clip';
    const view = open();
    expect(screen.getByRole('heading', { name: 'Tell us what you’re building.' })).toHaveFocus();
    expect(document.body.style.overflow).toBe('hidden');
    view.unmount();
    expect(document.body.style.overflow).toBe('clip');
  });
  it('asks only how we can help, a name and an email', () => {
    open();
    expect(screen.getAllByRole('textbox').map((field) => field.getAttribute('id'))).toEqual(['inquiry-notes', 'inquiry-name', 'inquiry-email']);
    expect(screen.queryByRole('group')).not.toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/budget|\$|scope|timeline/i);
  });
  it('requires the inquiry and focuses it first, in visual order', async () => {
    open(); submit();
    const notes = screen.getByLabelText('How can we help?');
    expect(notes).toHaveAttribute('aria-invalid', 'true');
    expect(notes).toHaveAccessibleDescription('Please tell us how we can help.');
    expect(screen.getByLabelText('Name')).toHaveAccessibleDescription('Please enter your name.');
    await waitFor(() => expect(notes).toHaveFocus());
    expect(sendInquiry).not.toHaveBeenCalled();
  });
  it('associates name errors and focuses the first invalid field', async () => {
    open('A new website.'); submit();
    const name = screen.getByLabelText('Name');
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(name).toHaveAccessibleDescription('Please enter your name.');
    await waitFor(() => expect(name).toHaveFocus());
    expect(sendInquiry).not.toHaveBeenCalled();
  });
  it('uses the schema email error rather than native validation', async () => {
    open('A new website.');
    fill('Name', 'Justin'); fill('Email', 'invalid');
    submit();
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Please enter a valid email.');
    await waitFor(() => expect(screen.getByLabelText('Email')).toHaveFocus());
    expect(sendInquiry).not.toHaveBeenCalled();
  });
  it('announces success only after sending the text that was carried in', async () => {
    vi.mocked(sendInquiry).mockResolvedValue({ ok: true });
    open('A new website.');
    expect(screen.getByLabelText('How can we help?')).toHaveValue('A new website.');
    fill('Name', 'Justin'); fill('Email', 'justin@example.com');
    submit();
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Inquiry sent.'));
    expect(sendInquiry).toHaveBeenCalledWith({ data: { name: 'Justin', email: 'justin@example.com', notes: 'A new website.', company: '' } });
  });
  it('offers the email fallback without claiming delivery when sending is not set up', async () => {
    vi.mocked(sendInquiry).mockResolvedValue({ ok: false, reason: 'not_configured' });
    open('A new website.');
    fill('Name', 'Justin'); fill('Email', 'justin@example.com');
    submit();
    const link = await screen.findByRole('link', { name: 'Open it in your email app' });
    expect(link.getAttribute('href')).toMatch(/^mailto:hello@mod12\.co\?/);
    expect(decodeURIComponent(link.getAttribute('href') ?? '')).toContain('A new website.');
    expect(screen.getByRole('status')).not.toHaveTextContent('Inquiry sent.');
    expect(screen.getByLabelText('How can we help?')).toHaveValue('A new website.');
  });
});
