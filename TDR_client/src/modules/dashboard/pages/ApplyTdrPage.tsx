import { useState, type FormEvent } from 'react'
import {
  inputClassName,
  labelClassName,
  labelTitleClassName,
  primaryButtonClassName,
} from '../helpers'

export default function ApplyTdrPage() {
  const [owner, setOwner] = useState('')
  const [area, setArea] = useState(0)
  const [fsi, setFsi] = useState(1)
  const isValid = owner.trim().length >= 3 && area > 0 && fsi > 0

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isValid) return
    setOwner('')
    setArea(0)
    setFsi(1)
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h1 className="mb-1 text-xl font-semibold">Apply TDR</h1>
      <p className="mb-4 text-sm text-slate-500">Submit new TDR application details for review and DRC generation.</p>
      <form onSubmit={onSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className={labelClassName}>
          <span className={labelTitleClassName}>Owner Name</span>
          <input value={owner} onChange={(e) => setOwner(e.target.value)} placeholder="Enter owner name" className={inputClassName} />
        </label>
        <label className={labelClassName}>
          <span className={labelTitleClassName}>Area (sq.m)</span>
          <input type="number" min={1} value={area || ''} onChange={(e) => setArea(Number(e.target.value))} placeholder="Enter area" className={inputClassName} />
        </label>
        <label className={labelClassName}>
          <span className={labelTitleClassName}>FSI</span>
          <input type="number" min={0.1} step="0.1" value={fsi} onChange={(e) => setFsi(Number(e.target.value))} placeholder="Enter FSI value" className={inputClassName} />
        </label>
        <div className="flex items-end">
          <button disabled={!isValid} className={`${primaryButtonClassName} w-full px-4`}>
            Submit Application
          </button>
        </div>
      </form>
      <p className="mt-3 text-xs text-slate-500">Demo mode: form is UI-only and does not persist to backend.</p>
      <p className="mt-1 text-xs text-slate-500">Current input preview: {owner || 'Owner'} / {area || 0} sqm / {fsi} FSI</p>
    </section>
  )
}
