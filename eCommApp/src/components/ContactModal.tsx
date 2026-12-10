import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface ContactModalProps {
    onClose: () => void;
}

const ContactModal = ({ onClose }: ContactModalProps) => {
    const [submitted, setSubmitted] = useState(false);
    const dialogRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const previousFocus = document.activeElement as HTMLElement | null;
        dialogRef.current?.querySelector<HTMLElement>('input, button')?.focus();
        return () => previousFocus?.focus();
    }, []);

    useEffect(() => {
        if (submitted) {
            dialogRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
        }
    }, [submitted]);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === 'Escape') {
            onClose();
        } else if (event.key === 'Tab') {
            const controls = dialogRef.current?.querySelectorAll<HTMLElement>('input, textarea, button');
            if (!controls?.length) return;
            const first = controls[0];
            const last = controls[controls.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        event.currentTarget.reset();
        setSubmitted(true);
    };

    return createPortal(
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content contact-modal" role="dialog" aria-modal="true"
                aria-labelledby="contact-modal-title" ref={dialogRef}
                onClick={event => event.stopPropagation()} onKeyDown={handleKeyDown}>
                {submitted ? (
                    <>
                        <h2 id="contact-modal-title">Thank you for your message</h2>
                        <button type="button" onClick={onClose}>Continue</button>
                    </>
                ) : (
                    <>
                        <h2 id="contact-modal-title">Contact Us</h2>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <label htmlFor="contact-name">Name</label>
                            <input id="contact-name" name="name" type="text" required />
                            <label htmlFor="contact-email">Email address</label>
                            <input id="contact-email" name="email" type="email" required />
                            <label htmlFor="contact-message">Message</label>
                            <textarea id="contact-message" name="message" required />
                            <button type="submit">Send</button>
                        </form>
                        <button type="button" onClick={onClose}>Close</button>
                    </>
                )}
            </div>
        </div>,
        document.body
    );
};

export default ContactModal;
