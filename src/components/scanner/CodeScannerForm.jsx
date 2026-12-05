import { useActionState, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { useCodes } from '@/hooks/useCodes';
import { useI18n } from '@/store/I18nContext';
import { useSession } from '@/store/SessionContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import ModalDrawer from '@/components/ui/ModalDrawer';

function ScannerSubmitButton({ loading, label }) {
  const { pending } = useFormStatus();
  const isBusy = pending || loading;

  return (
    <Button type="submit" loading={isBusy} disabled={isBusy}>
      {label}
    </Button>
  );
}

export default function CodeScannerForm() {
  const { t } = useI18n();
  const { codes, loading } = useCodes();
  const { applyCode, usedCodes } = useSession();

  const [value, setValue] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [feedback, applyCodeAction] = useActionState(
    async (_prevState, formData) => {
      const codeValue = String(formData.get('scannerCode') || '');
      const result = applyCode(codeValue, codes);
      const ok = result.status === 'success';

      if (ok) {
        setValue((currentValue) => currentValue === codeValue ? '' : currentValue);
      }

      return {
        ok,
        message: t(result.messageKey)
      };
    },
    { ok: false, message: '' }
  );

  return (
    <>
      <Card title={t('scanner.heading')}>
        <form className="scanner-form" action={applyCodeAction}>
          <Input
            name="scannerCode"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={t('scanner.placeholder')}
            aria-label={t('scanner.heading')}
          />

          <div className="row-actions">
            <ScannerSubmitButton loading={loading} label={t('scanner.submit')} />

            <Button type="button" variant="ghost" onClick={() => setDrawerOpen(true)}>
              {t('scanner.openHelp')}
            </Button>
          </div>
        </form>

        {feedback.message ? (
          <p className={feedback.ok ? 'status-message success' : 'status-message error'}>{feedback.message}</p>
        ) : null}

        {usedCodes.length ? (
          <div className="scanner-used-codes">
            <p className="scanner-used-codes-title">{t('scanner.usedCodes')}</p>
            <ul className="scanner-used-codes-list">
              {usedCodes.map((code) => (
                <li key={code}>
                  <code>{code}</code>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Card>

      <ModalDrawer open={drawerOpen} title={t('code.helpTitle')} onClose={() => setDrawerOpen(false)}>
        <ul className="simple-list">
          {codes.map((code) => (
            <li key={code.code}>
              <strong>{code.code}</strong> - {t(code.descriptionKey || code.messageKey)}
            </li>
          ))}
        </ul>
      </ModalDrawer>
    </>
  );
}
