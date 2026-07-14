import React from 'react';

import { LegalDocument } from '../../src/components/LegalDocument';
import { privacyDoc } from '../../src/legal/content';

export default function PrivacyScreen() {
  return <LegalDocument doc={privacyDoc} />;
}
