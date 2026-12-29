import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { useForm, useStore } from '@tanstack/react-form'
import { LoaderCircle, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { emptyContact, maxLengths, validators } from './contactSchema'
import { acceptsEmail } from './emailDomain'
import { fallbackHref, sendMessage } from './sendMessage'

/** What the visitor asked about: a client name, or null for a general message. */
export type ContactRequest = { topic: string | null }

type ContactDialogProps = {
  request: ContactRequest | null
  onClose: () => void
}

type SendStatus = 'idle' | 'sent' | 'failed'

const controlClass =
  'w-full rounded-lg border border-muted-foreground/80 bg-background px-3 text-base text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive read-only:opacity-60'

type FieldProps = {
  id: string
  label: string
  name: string
  value: string
  error: string | undefined
  maxLength: number
  readOnly: boolean
  onValueChange: (value: string) => void
  onBlur?: () => void
  type?: 'text' | 'email'
  autoComplete?: 'name' | 'email'
  /** Renders a textarea of this many rows. */
  rows?: number
}

function Field({ id, label, error, onValueChange, type = 'text', rows, ...rest }: FieldProps) {
  const errorId = `${id}-error`
  const shared = {
    ...rest,
    id,
    required: true,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? errorId : undefined,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onValueChange(event.target.value),
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      {rows ? (
        <textarea {...shared} rows={rows} className={cn(controlClass, 'resize-y py-2 leading-relaxed')} />
      ) : (
        <input {...shared} type={type} className={cn(controlClass, 'h-11')} />
      )}
      {error ? (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}

function ContactDialog({ request, onClose }: ContactDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<SendStatus>('idle')
  const [sentTo, setSentTo] = useState('')
  const topic = request?.topic ?? null

  const form = useForm({
    defaultValues: emptyContact,
    // Otherwise pressing send again with an error showing does nothing, not even move focus to it.
    canSubmitWhenInvalid: true,
    onSubmit: async ({ value, formApi }) => {
      setStatus('idle')
      if (!(await sendMessage(value, topic))) {
        setStatus('failed')
        return
      }
      setSentTo(value.email.trim())
      setStatus('sent')
      formApi.reset()
    },
    onSubmitInvalid: () => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
  })

  const isSending = useStore(form.store, (state) => state.isSubmitting)

  useEffect(() => {
    if (request) dialogRef.current?.showModal()
  }, [request])

  const close = () => dialogRef.current?.close()

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="contact-form-title"
      // An unsent draft stays, so closing by accident loses nothing.
      onClose={() => {
        setStatus('idle')
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close()
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(30rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-xl border border-border bg-background text-foreground backdrop:bg-[oklch(0.17_0.02_262/0.6)]"
    >
      <div className="relative flex flex-col gap-5 p-5 sm:p-6">
        <h2 id="contact-form-title" className="pr-10 text-2xl heading text-balance">
          {topic ? `A project like ${topic}` : 'Tell me about your project'}
        </h2>

        {status === 'sent' ? (
          <div className="flex flex-col items-start gap-5">
            <p role="status" className="text-base leading-relaxed text-pretty break-words">
              Message sent. I will reply to {sentTo}.
            </p>
            <Button size="lg" className="px-4" autoFocus onClick={close}>
              Close
            </Button>
          </div>
        ) : (
          <form
            ref={formRef}
            noValidate
            aria-busy={isSending}
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              if (!form.state.isSubmitting) void form.handleSubmit()
            }}
          >
            <form.Field name="name" validators={{ onSubmit: ({ value }) => validators.name(value) }}>
              {(field) => (
                <Field
                  id="contact-name"
                  label="Name"
                  error={field.state.meta.errors[0]}
                  name={field.name}
                  value={field.state.value}
                  autoComplete="name"
                  maxLength={maxLengths.name}
                  readOnly={isSending}
                  onValueChange={field.handleChange}
                />
              )}
            </form.Field>
            <form.Field
              name="email"
              validators={{
                // Quiet while they first type, then live once they leave the field.
                onChange: ({ value, fieldApi }) =>
                  fieldApi.state.meta.isBlurred && value.trim() ? validators.email(value) : undefined,
                onSubmit: ({ value }) => validators.email(value),
                onSubmitAsync: async ({ value }) =>
                  (await acceptsEmail(value))
                    ? undefined
                    : `${value.trim().split('@').at(-1)} does not accept email. Check the address.`,
              }}
            >
              {(field) => (
                <Field
                  id="contact-email"
                  label="Email"
                  error={field.state.meta.errors[0]}
                  name={field.name}
                  type="email"
                  value={field.state.value}
                  autoComplete="email"
                  onBlur={() => {
                    field.handleBlur()
                    void field.validate('change')
                  }}
                  maxLength={maxLengths.email}
                  readOnly={isSending}
                  onValueChange={field.handleChange}
                />
              )}
            </form.Field>
            <form.Field name="message" validators={{ onSubmit: ({ value }) => validators.message(value) }}>
              {(field) => (
                <Field
                  id="contact-message"
                  label="What do you need?"
                  error={field.state.meta.errors[0]}
                  name={field.name}
                  rows={5}
                  value={field.state.value}
                  maxLength={maxLengths.message}
                  readOnly={isSending}
                  onValueChange={field.handleChange}
                />
              )}
            </form.Field>
            <form.Field name="website">
              {(field) => (
                <input
                  name={field.name}
                  value={field.state.value}
                  onChange={(event) => field.handleChange(event.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
              )}
            </form.Field>

            {status === 'failed' ? (
              <p role="alert" className="text-sm leading-relaxed text-pretty text-destructive">
                I could not confirm your message was sent. Try again, or{' '}
                <a
                  href={fallbackHref(topic, form.state.values.message)}
                  className="rounded-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  send it by email
                </a>
                .
              </p>
            ) : null}

            {/* aria-disabled, not disabled: disabling would drop keyboard focus mid-send. */}
            <Button
              type="submit"
              size="lg"
              aria-disabled={isSending}
              className="w-fit px-4 aria-disabled:cursor-not-allowed aria-disabled:opacity-70"
            >
              {isSending ? (
                <LoaderCircle aria-hidden="true" data-icon="inline-start" className="animate-spin motion-reduce:animate-none" />
              ) : null}
              {isSending ? 'Sending...' : 'Send message'}
            </Button>
          </form>
        )}

        {/* Last in the DOM so the dialog opens with focus on the first field. */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Close"
          onClick={close}
          className="absolute top-4 right-4 text-muted-foreground"
        >
          <X />
        </Button>
      </div>
    </dialog>
  )
}

export default ContactDialog
