import { useState } from 'react'

interface Props {
  resetData: () => void
  counts: { customers: number; orders: number }
  shopName: string
  setShopName: (name: string) => void
}

export default function Settings({ resetData, counts, shopName, setShopName }: Props) {
  const [draftName, setDraftName] = useState(shopName)
  const [saved, setSaved] = useState(false)

  const reset = () => {
    if (
      window.confirm(
        'Reset all data back to the original sample data? Any customers or orders you added will be lost.',
      )
    ) {
      resetData()
    }
  }

  const saveName = () => {
    setShopName(draftName)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 1600)
  }

  return (
    <div>
      <div className="page-head">
        <div className="eyebrow">Khata Agent</div>
        <h1>Settings</h1>
        <p>Your shop name, your data, and about this product.</p>
      </div>

      <div className="panel" style={{ marginBottom: 20 }}>
        <h3>Shop name on reminders</h3>
        <p style={{ marginTop: 0 }}>
          WhatsApp reminder drafts in the Agent tab sign off with this name. Set it to
          your own shop name once, and every draft uses it.
        </p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input
            value={draftName}
            onChange={(e) => setDraftName(e.target.value)}
            placeholder="e.g. Ahmed General Store"
            style={{ flex: '1 1 220px', padding: '8px 10px' }}
          />
          <button className="btn" onClick={saveName}>
            {saved ? 'Saved ✓' : 'Save shop name'}
          </button>
        </div>
      </div>

      <div className="panel" style={{ marginBottom: 20 }}>
        <h3>Your data</h3>
        <p style={{ marginTop: 0 }}>
          Currently holding <span className="strong">{counts.customers} customers</span> and{' '}
          <span className="strong">{counts.orders} orders</span>. Everything is stored in this
          browser (localStorage), nothing leaves your device, and there is no account or
          monthly fee.
        </p>
        <button className="btn danger-ghost" onClick={reset}>
          Reset to sample data
        </button>
      </div>

      <div className="panel">
        <h3>About this product</h3>
        <p style={{ marginTop: 0, lineHeight: 1.65 }}>
          Khata Agent is an udhaar follow up assistant for small shops: keep your
          customer book, track orders and partial payments, and get a ranked list
          every day of who to follow up, with the WhatsApp reminder already drafted.
          Built by{' '}
          <span className="strong">Orbixedge</span>, Karachi, working worldwide.
        </p>
        <p style={{ lineHeight: 1.65 }}>
          <strong>Sample data.</strong> The app starts with fictional sample customers and
          orders so you can see every feature working. Delete them and add your own
          customers whenever you are ready.
        </p>
      </div>
    </div>
  )
}
