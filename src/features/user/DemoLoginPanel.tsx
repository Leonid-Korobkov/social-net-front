'use client'

import { demoCredentials } from '@/utils/demoAccount'
import { Button } from '@heroui/react'
import { useState } from 'react'
import { IoCheckmark, IoChevronDown, IoCopyOutline } from 'react-icons/io5'

type CredentialKey = keyof typeof demoCredentials

const fields: { key: CredentialKey; label: string }[] = [
  { key: 'email', label: 'Email' },
  { key: 'password', label: 'Пароль' },
]

export default function DemoLoginPanel({
  onFill,
}: {
  onFill: () => void
}) {
  const [copied, setCopied] = useState<CredentialKey | null>(null)
  const [status, setStatus] = useState('')

  const copy = async (key: CredentialKey, label: string) => {
    try {
      await navigator.clipboard.writeText(demoCredentials[key])
      setCopied(key)
      setStatus(`${label} скопирован`)
    } catch {
      setCopied(null)
      setStatus('Не удалось скопировать. Выделите текст вручную.')
    }
  }

  return (
    <details className="group rounded-xl border border-default-200 bg-default-50">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl p-3 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block text-small font-semibold">Демо-аккаунт</span>
          <span className="mt-0.5 block text-tiny text-default-600">
            Посмотреть Zling без регистрации
          </span>
        </span>
        <IoChevronDown
          aria-hidden="true"
          className="shrink-0 text-lg text-default-600 transition-transform group-open:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      <div className="px-3 pb-3">
        <p className="mb-3 text-tiny text-default-600">
          Общий аккаунт, доступен только просмотр.
        </p>
        <dl className="overflow-hidden rounded-lg border border-default-200 bg-content1">
          {fields.map(({ key, label }) => (
            <div
              key={key}
              className="flex items-center justify-between gap-2 px-2.5 first:border-b first:border-default-200"
            >
              <div className="min-w-0 py-2">
                <dt className="text-tiny text-default-500">{label}</dt>
                <dd className="select-all break-all font-mono text-small leading-tight">
                  {demoCredentials[key]}
                </dd>
              </div>
              <Button
                type="button"
                isIconOnly
                variant="light"
                aria-label={`Копировать ${key === 'email' ? 'email' : 'пароль'}`}
                className="h-11 w-11 min-w-11 shrink-0 text-default-600"
                onPress={() => void copy(key, label)}
              >
                {copied === key ? (
                  <IoCheckmark aria-hidden="true" className="text-lg text-success" />
                ) : (
                  <IoCopyOutline aria-hidden="true" className="text-lg" />
                )}
              </Button>
            </div>
          ))}
        </dl>
        <Button
          type="button"
          fullWidth
          size="sm"
          variant="flat"
          color="default"
          className="mt-2 font-medium"
          onPress={() => {
            onFill()
            setCopied(null)
            setStatus('Данные для входа заполнены')
          }}
        >
          Заполнить поля
        </Button>
        <p role="status" className={status ? 'mt-2 text-tiny text-default-600' : 'sr-only'}>
          {status}
        </p>
      </div>
    </details>
  )
}
