import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import Header from './Header';

describe('Contact Us', () => {
    it('opens from the header, confirms submission, and clears the form', async () => {
        const user = userEvent.setup();
        render(<MemoryRouter><Header /></MemoryRouter>);

        const trigger = screen.getByRole('button', { name: 'Contact Us' });
        expect(screen.getByRole('link', { name: 'Cart' })).toHaveAttribute('href', '/cart');
        await user.click(trigger);

        const dialog = screen.getByRole('dialog', { name: 'Contact Us' });
        const name = within(dialog).getByLabelText('Name');
        const email = within(dialog).getByLabelText('Email address');
        const message = within(dialog).getByLabelText('Message');
        expect(name).toHaveFocus();
        await user.click(within(dialog).getByRole('button', { name: 'Send' }));
        expect(screen.getByRole('dialog', { name: 'Contact Us' })).toBeInTheDocument();

        await user.type(name, 'Jane Doe');
        await user.type(email, 'jane@example.com');
        await user.type(message, 'Hello!');
        await user.click(within(dialog).getByRole('button', { name: 'Send' }));

        const confirmation = screen.getByRole('dialog', { name: 'Thank you for your message' });
        const continueButton = within(confirmation).getByRole('button', { name: 'Continue' });
        expect(continueButton).toHaveFocus();
        await user.click(continueButton);
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(trigger).toHaveFocus();

        await user.click(trigger);
        expect(screen.getByLabelText('Name')).toHaveValue('');
        expect(screen.getByLabelText('Email address')).toHaveValue('');
        expect(screen.getByLabelText('Message')).toHaveValue('');
    });

    it('supports keyboard focus wrapping and closing with Escape', async () => {
        const user = userEvent.setup();
        render(<MemoryRouter><Header /></MemoryRouter>);
        const trigger = screen.getByRole('button', { name: 'Contact Us' });
        await user.click(trigger);
        await user.tab({ shift: true });
        expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
        await user.tab();
        expect(screen.getByLabelText('Name')).toHaveFocus();
        await user.keyboard('{Escape}');
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(trigger).toHaveFocus();
    });
});
