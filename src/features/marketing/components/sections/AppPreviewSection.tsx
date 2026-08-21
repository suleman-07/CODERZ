const SIDEBAR_ITEMS = [
  'Tasks',
  'Integrations',
  'Analytics',
  'Leads',
  'My Automations',
  'My Accounts',
  'Team',
  'Settings',
]

const TOOLS = [
  'Started',
  'Messages',
  'Email',
  'Call',
  'Clipboard',
  'Data Storage',
  'Condition',
  'Delay',
  'Webhook',
  'Code',
]

export function AppPreviewSection() {
  return (
    <div className="preview-wrap">
      <div className="preview">
        <div className="pv-side">
          <div className="pv-logo">
            <span className="logo-mark">⁂</span>
            FLOKANA
          </div>
          {SIDEBAR_ITEMS.map((item) => (
            <div
              key={item}
              className={`pv-item${item === 'My Automations' ? ' active' : ''}`}
            >
              <span className="pv-dot" />
              {item}
            </div>
          ))}
        </div>

        <div className="pv-main">
          <div className="pv-topbar">
            <span className="pv-title">My Automation</span>
            <span className="pv-search" />
            <button type="button" className="pv-btn">
              Run Automation
            </button>
          </div>
          <div className="chip">⚡ Starting Point</div>
          <div className="connector" />
          <div className="node">
            <span className="node-ic" style={{ background: '#7A5AF8' }}>
              1
            </span>
            <span>
              <b>New form response from Google Form</b>
              <br />
              Customer Satisfaction
            </span>
          </div>
          <div className="connector" />
          <div className="node">
            <span className="node-ic" style={{ background: '#6D4BF0' }}>
              2
            </span>
            <span>
              <b>Send notif to email</b>
              <br />
              info_customer@company.com
            </span>
          </div>
          <div className="connector" />
          <div className="node">
            <span className="node-ic" style={{ background: '#12B76A' }}>
              3
            </span>
            <span>
              <b>Create Google Sheet</b>
              <br />
              customer_satisfaction_2024
            </span>
          </div>
          <div className="connector" />
          <div className="plus">+</div>
          <button type="button" className="watch">
            Watch demo video
          </button>
        </div>

        <div className="pv-right">
          <div className="pv-tabs">
            <span>Core</span>
            <span>Triggers</span>
            <span>Apps</span>
          </div>
          <div className="pv-grid">
            {TOOLS.map((tool) => (
              <div key={tool} className={`pv-tool${tool === 'Email' ? ' sel' : ''}`}>
                <i />
                {tool}
              </div>
            ))}
          </div>
        </div>

        <div className="presenter">
          <span className="presenter-avatar" />
          <span className="presenter-label">
            Introducing Flokana, Next-Gen Automation
          </span>
        </div>
      </div>
    </div>
  )
}
