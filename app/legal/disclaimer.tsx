import React from 'react';

import { LegalDocument } from '../../src/components/LegalDocument';
import { disclaimerDoc } from '../../src/legal/content';

export default function DisclaimerScreen() {
  return <LegalDocument doc={disclaimerDoc} />;
}
