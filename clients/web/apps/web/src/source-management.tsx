import { uuid } from './uuid.js';
import { useEffect, useState } from 'react';
import { confirmAction } from '@hentai-park/design-system';
import type { SiteAccount } from './shared/source-account-sheet.js';
import { request } from './api.js';
import { pluginText, t } from './i18n.js';
import { SourceLoginControls } from './source-login-controls.js';

type Row = Record<string, unknown>;
type Setting = {
  key: string;
  label: string;
  description?: string;
  type: string;
  values?: Array<{ value: string | number | boolean; label: string }>;
  options?: Array<{ value: string | number | boolean; label: string }>;
};

const failure = (error: unknown) => (error instanceof Error ? error.message : t('操作未能完成。'));

export function SourceManagement({
  source,
  manifest,
  enabled,
  onOpenAccount,
  account,
  managedVersion,
}: {
  source: string;
  manifest: Row;
  enabled: boolean;
  onOpenAccount?: () => void;
  account: SiteAccount;
  managedVersion: number;
}) {
  const path = '/api/v1/sources/' + encodeURIComponent(source);
  const declarations = (Array.isArray(manifest.settings) ? (manifest.settings as Setting[]) : []).filter(
    (item) => !((manifest.account as Row | undefined)?.managedAccount === true && item.key === 'managedAccount'),
  );
  const [saved, setSaved] = useState<Row>({});
  const [draft, setDraft] = useState<Row>({});
  const settings = { ...saved, ...draft };
  const dirty = Object.keys(draft).length > 0;
  const [hasRequestHeaders, setHasRequestHeaders] = useState(false);
  const [version, setVersion] = useState(0);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [reload, setReload] = useState(0);
  const [loading, setLoading] = useState(true);
  const hasSettings = declarations.length > 0;

  // A managed-account change also advances the settings version. Keep edited fields over the new snapshot.
  useEffect(() => {
    if (!hasSettings) return;
    const abort = new AbortController();
    setLoading(true);
    void request<{ settings: Row; version: number; hasRequestHeaders: boolean }>(path + '/settings', { signal: abort.signal })
      .then(result => {
        if (abort.signal.aborted) return;
        setHasRequestHeaders(result.hasRequestHeaders);
        setSaved(result.settings);
        setVersion(result.version);
      })
      .catch(error => { if (!abort.signal.aborted) setNotice(failure(error)); })
      .finally(() => { if (!abort.signal.aborted) setLoading(false); });
    return () => abort.abort();
  }, [path, hasSettings, managedVersion, reload]);

  const save = async () => {
    setBusy(true);
    setNotice('');
    try {
      const result = await request<{ settings: Row; version: number; hasRequestHeaders: boolean }>(path + '/settings', {
        method: 'PATCH',
        body: JSON.stringify({ settings, version, requestKey: uuid() }),
      });
      setSaved(result.settings);
      setHasRequestHeaders(result.hasRequestHeaders);
      setVersion(result.version);
      setDraft({});
      setNotice(t('站点设置已保存。'));
    } catch (error) {
      setNotice(failure(error) + t(' 当前草稿已保留，可重新读取后再保存。'));
    } finally {
      setBusy(false);
    }
  };

  // Disabled installed sources keep local settings editable, but must not run account or verification flows.

  return (
    <>
      {enabled ? <SourceLoginControls
        source={source}
        verification
        onCompleted={() => setNotice(t('站点验证已完成，请返回内容页面重试。'))}
      /> : null}
      {enabled && manifest.account && onOpenAccount ? (
        <section className="settings-panel source-account-summary-row" aria-label={t('站点账号状态')}>
          <div>
            <h2 style={{ margin: 0 }}>{t('账号状态')}</h2>
            <p role="status" style={{ margin: '4px 0 0' }}>
              {account.label}
            </p>
          </div>
          <button
            type="button"
            className={account.loggedIn ? 'secondary-link' : 'primary-link'}
            onClick={onOpenAccount}
          >
            {account.loggedIn ? t('管理账号') : t('站点登录')}
          </button>
        </section>
      ) : null}

      {declarations.length ? (
        <section className="settings-panel" aria-label={t('站点设置')}>
          <h2>{t('站点设置')}</h2>
          <form
            inert={busy || loading}
            onSubmit={(event) => {
              event.preventDefault();
              void save();
            }}
          >
            {declarations.map((item) => {
              const options = item.values ?? item.options ?? [];
              const value = settings[item.key];
              const change = (next: unknown) => {
                setDraft(current => ({ ...current, [item.key]: next }));
              };
              if (item.type === 'multi') {
                const selectedArr = Array.isArray(value) ? value.map((v) => JSON.stringify(v)) : [];
                return (
                  <fieldset key={item.key}>
                    <legend>{pluginText(manifest, item.label)}</legend>
                    <div className="multi-pill-group">
                      {options.map((opt) => {
                        const ser = JSON.stringify(opt.value);
                        const active = selectedArr.includes(ser);
                        return (
                          <button
                            key={ser}
                            type="button"
                            className={`chip ${active ? 'active' : ''}`}
                            aria-pressed={active}
                            onClick={() => {
                              const nextArr = active ? selectedArr.filter((s) => s !== ser) : [...selectedArr, ser];
                              change(
                                nextArr
                                  .map((s) => options.find((c) => JSON.stringify(c.value) === s)?.value)
                                  .filter((v) => v !== undefined),
                              );
                            }}
                          >
                            {pluginText(manifest, opt.label)}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                );
              }
              return (
                <label key={item.key}>
                  {pluginText(manifest, item.label)}
                  {item.type === 'switch' ? (
                    <input
                      type="checkbox"
                      role="switch"
                      checked={value === true}
                      onChange={(event) => change(event.target.checked)}
                    />
                  ) : item.type === 'select' ? (
                    <select
                      value={value === undefined ? '' : JSON.stringify(value)}
                      onChange={(event) =>
                        change(options.find((option) => JSON.stringify(option.value) === event.target.value)?.value)
                      }
                    >
                      <option value="" disabled>
                        {t('请选择')}
                      </option>
                      {options.map((option) => (
                        <option key={JSON.stringify(option.value)} value={JSON.stringify(option.value)}>
                          {pluginText(manifest, option.label)}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={item.type === 'number' ? 'number' : item.type === 'password' ? 'password' : 'text'}
                      value={typeof value === 'string' || typeof value === 'number' ? value : ''}
                      placeholder={item.key === 'siteRequestHeaders' && hasRequestHeaders && value === undefined ? '••••••••' : undefined}
                      autoComplete="off"
                      onChange={(event) =>
                        change(item.type === 'number' ? Number(event.target.value) : event.target.value)
                      }
                    />
                  )}
                  {item.key === 'siteRequestHeaders' && hasRequestHeaders && value === undefined ? (
                    <button type="button" className="chip" onClick={() => change('')}>{t('清除')}</button>
                  ) : null}
                  <small>{item.description ? pluginText(manifest, item.description) : null}</small>
                </label>
              );
            })}
            <div className="action-row">
              <button className="primary-link" disabled={busy || !dirty}>
                {t('保存站点设置')}
              </button>
              <button
                className="chip"
                type="button"
                disabled={busy}
                onClick={async () => {
                  if (!dirty || (await confirmAction(t('重新读取将丢弃此标签页尚未保存的站点设置，继续？')))) {
                    setDraft({});
                    setNotice('');
                    setReload(value => value + 1);
                  }
                }}
              >
                {t('重新读取')}
              </button>
            </div>
          </form>
        </section>
      ) : null}

      {notice ? <p role="status">{notice}</p> : null}
    </>
  );
}
