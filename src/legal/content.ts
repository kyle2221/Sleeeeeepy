/**
 * Legal & policy documents rendered by the screens in app/legal/.
 * Placeholder text for a demo product — have real counsel review before
 * shipping to an app store.
 */

export interface LegalSection {
  heading?: string;
  body: string;
}

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export const disclaimerDoc: LegalDoc = {
  title: 'Sleep Disclaimer',
  updated: 'July 11, 2026',
  intro:
    'Sleepi is a wellness and entertainment product. Please read this disclaimer carefully before relying on anything the app tells you about your sleep.',
  sections: [
    {
      heading: 'Sleepi is not a medical device',
      body:
        'Sleepi, its sleep scores, rankings, streaks, championships, and awards are provided for general wellness, motivation, and entertainment purposes only. Sleepi is not a medical device and is not intended to diagnose, treat, cure, monitor, or prevent any disease or medical condition, including sleep disorders such as insomnia, sleep apnea, restless legs syndrome, or narcolepsy.',
    },
    {
      heading: 'Not medical advice',
      body:
        'Nothing in Sleepi constitutes medical advice. The sleep score is a simplified model built on data reported by your wearable; it cannot capture your full health picture. Always seek the advice of a physician or other qualified health provider with any questions you may have regarding sleep or a medical condition. Never disregard professional medical advice, or delay seeking it, because of a number, rank, or award you saw in Sleepi.',
    },
    {
      heading: 'Data accuracy depends on your wearable',
      body:
        'Sleep stages and durations are estimated by third-party devices (Fitbit, Apple Watch, WHOOP, Samsung Galaxy Watch) using motion and heart-rate signals. Consumer wearables can and do misclassify sleep. Sleepi displays and scores the data it receives and cannot guarantee its accuracy, completeness, or availability.',
    },
    {
      heading: 'Sleep should stay fun',
      body:
        'Gamification is meant to encourage healthy routines, not anxiety. If tracking your sleep makes it harder to sleep (a real phenomenon sometimes called orthosomnia), or if chasing scores, streaks, or championships is causing you stress, please take a break from the app. Missing a night, a streak, or a trophy does not matter; resting does.',
    },
    {
      heading: 'When to seek help',
      body:
        'If you regularly struggle to fall or stay asleep, snore heavily or gasp during sleep, experience excessive daytime sleepiness, or fall asleep in unsafe situations such as while driving, contact a healthcare professional. If you believe you are experiencing a medical emergency, call your local emergency number immediately.',
    },
    {
      heading: 'Drive and operate safely',
      body:
        'A good Sleepi score is not confirmation that you are fit to drive, operate machinery, or perform safety-critical work. Always judge your own alertness independently of the app.',
    },
  ],
};

export const termsDoc: LegalDoc = {
  title: 'Terms of Service',
  updated: 'July 11, 2026',
  intro:
    'These Terms of Service ("Terms") govern your use of the Sleepi mobile application ("Sleepi", "the app", "we", "us"). By creating an account, connecting a wearable, or otherwise using Sleepi, you agree to these Terms. If you do not agree, do not use the app.',
  sections: [
    {
      heading: '1. Eligibility',
      body:
        'You must be at least 13 years old (or the minimum digital-consent age in your country, if higher) to use Sleepi. If you are under 18, you confirm that a parent or guardian has reviewed and agreed to these Terms on your behalf.',
    },
    {
      heading: '2. Your account and data sources',
      body:
        'Sleepi reads sleep data from third-party services and devices that you explicitly connect (Fitbit, Apple Health, WHOOP, Samsung Health). Your use of those devices and services is governed by their own terms and privacy policies, and you are responsible for maintaining those accounts. You may disconnect a data source at any time from the Profile tab.',
    },
    {
      heading: '3. The Sleep Championships and fair play',
      body:
        'Championships rank participants by scores computed from wearable data. You agree not to falsify, spoof, replay, or otherwise manipulate sleep data, use multiple accounts, or exploit bugs to gain a competitive advantage. We may recalculate results, void standings, remove awards, or suspend accounts involved in manipulation, at our sole discretion.',
    },
    {
      heading: '4. Digital awards',
      body:
        'Trophies, badges, XP, levels, streaks, and other digital awards are virtual items with no monetary value. They are not redeemable, transferable, or exchangeable for anything outside the app, and we may modify, rebalance, or discontinue them at any time.',
    },
    {
      heading: '5. Health and safety',
      body:
        'Sleepi is a wellness product, not a medical device. You acknowledge the Sleep Disclaimer, which is incorporated into these Terms by reference. You agree not to use Sleepi as a basis for medical decisions.',
    },
    {
      heading: '6. Acceptable use',
      body:
        'You agree not to: reverse engineer, scrape, or disrupt the app or its services; upload unlawful, hateful, or harassing content (including display names); infringe the rights of others; or use Sleepi in violation of applicable law. Display names that are offensive or impersonate others may be reset.',
    },
    {
      heading: '7. Intellectual property',
      body:
        'Sleepi, including its design, pillow buttons, artwork, scoring model, and content, is owned by us or our licensors and protected by intellectual-property laws. We grant you a personal, non-exclusive, non-transferable, revocable license to use the app for its intended purpose.',
    },
    {
      heading: '8. Termination',
      body:
        'You may stop using Sleepi at any time; deleting the app and disconnecting data sources ends data collection. We may suspend or terminate access for breach of these Terms. Sections that by their nature should survive termination (including limitations of liability) survive.',
    },
    {
      heading: '9. Disclaimers and limitation of liability',
      body:
        'Sleepi is provided "as is" and "as available", without warranties of any kind, express or implied, including fitness for a particular purpose and accuracy of data. To the maximum extent permitted by law, we are not liable for indirect, incidental, special, consequential, or punitive damages, or for any loss of data, sleep, health outcomes, or championship results, arising from your use of the app.',
    },
    {
      heading: '10. Changes to these Terms',
      body:
        'We may update these Terms from time to time. Material changes will be announced in the app, and the "Last updated" date revised. Continued use after changes take effect constitutes acceptance.',
    },
    {
      heading: '11. Contact',
      body:
        'Questions about these Terms can be sent to legal@sleepi.app. Governing law and venue provisions should be completed for the jurisdiction in which the operating entity is established.',
    },
  ],
};

export const privacyDoc: LegalDoc = {
  title: 'Privacy Policy',
  updated: 'July 11, 2026',
  intro:
    'This Privacy Policy explains what Sleepi collects, how it is used, and the choices you have. Sleep data is sensitive health-adjacent data, and we treat it that way.',
  sections: [
    {
      heading: '1. Data we collect',
      body:
        'Sleep data: sleep sessions, stages (deep, REM, light, awake), durations, bed and wake times, and derived metrics such as scores and streaks, read from the wearable service you connect. Account data: display name and connected-device type. Technical data: basic diagnostics needed to keep the app working. In this demo build, all sleep data is simulated and stored only on your device.',
    },
    {
      heading: '2. How we use it',
      body:
        'We use sleep data to compute your Sleepi score, power trends and history, evaluate badges and streaks, and place you in the weekly Sleep Championships. We do not sell your personal data, and we do not use your sleep data for advertising.',
    },
    {
      heading: '3. Leaderboards and what others see',
      body:
        'Other championship participants can see only your display name, avatar initials, weekly championship points, streak length, and rank. They never see your raw sleep sessions, bed times, or health details. You can change your display name at any time in the Profile tab.',
    },
    {
      heading: '4. Third-party data sources',
      body:
        'When you connect Fitbit (Google), Apple Health, WHOOP, or Samsung Health, Sleepi requests read-only access limited to sleep data, using each platform’s official authorization flow. We never receive your passwords for those services, and their handling of your data is governed by their own privacy policies. Revoking access in the source platform or disconnecting in Sleepi stops further syncing.',
    },
    {
      heading: '5. Storage, retention, and deletion',
      body:
        'Sleep history is retained while your account is active so trends and championships work. Using "Disconnect & erase data" in the Profile tab deletes your sleep history and disconnects your wearable. In this demo build, that action wipes all locally stored data immediately.',
    },
    {
      heading: '6. Security',
      body:
        'We use platform-standard protections (sandboxed storage on device, encrypted transport for any network calls). No system is perfectly secure, so please use a device passcode and keep your wearable accounts protected with strong passwords.',
    },
    {
      heading: '7. Children',
      body:
        'Sleepi is not directed at children under 13, and we do not knowingly collect data from them. If you believe a child has used Sleepi, contact us and we will delete the data.',
    },
    {
      heading: '8. Your rights',
      body:
        'Depending on where you live, you may have rights to access, correct, export, or delete your personal data, and to object to or restrict certain processing. Contact privacy@sleepi.app to exercise them; deletion is also always available in-app.',
    },
    {
      heading: '9. Changes to this policy',
      body:
        'We will post updates here and revise the "Last updated" date. Material changes will be highlighted in the app before they take effect.',
    },
  ],
};
