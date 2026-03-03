import { useEffect, useState } from 'react';

import Checkbox from '../../../components/Checkbox';
import { useI18n } from '@/apps/renderer/localize/use-i18n';

export default function StartMinimized() {
  const { translate } = useI18n();
  const [checked, setChecked] = useState<boolean>(false);

  function refreshValue() {
    window.electron.isStartMinimizedEnabled().then(setChecked);
  }

  useEffect(() => {
    refreshValue();
  }, []);

  const setStartMinimized = async () => {
    await window.electron.toggleStartMinimized();
    refreshValue();
  };

  return <Checkbox label={translate('settings.general.start-minimized')} checked={checked} onClick={setStartMinimized} />;
}
