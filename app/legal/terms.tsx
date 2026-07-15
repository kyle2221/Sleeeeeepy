import React from 'react';

import { LegalDocument } from '../../src/components/LegalDocument';
import { termsDoc } from '../../src/legal/content';

export default function TermsScreen() {
  return <LegalDocument doc={termsDoc} />;
}
