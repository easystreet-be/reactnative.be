export type Guide = {
  slug: string;
  title: string;
  summary: string;
  sections: { heading: string; text: string; bullets?: string[] }[];
  resources: { label: string; href: string }[];
  service: { label: string; path: string; placement: string };
};

export const guides: Guide[] = [
  {
    slug: "react-native-agencies-belgium",
    title: "How to choose a React Native agency in Belgium",
    summary:
      "Use a past project to shortlist agencies, then give the people who would build your app the same problem to solve.",
    sections: [
      {
        heading: "Find a reference with the same hard part",
        text: "A telecom app might be a better reference for a utilities company than another utilities app. Both teams may need to show usage from a billing system that updates hours late. Write down the one constraint most likely to delay your launch and look for a team that has handled it.",
        bullets: [
          "For customer accounts and usage data, ask ACA Group about its work on My Viking.",
          "For work with physical devices, ask Easy Street about Open-to and its bike lockers.",
          "For connected devices, ask In The Pocket how it tested Onecta for Daikin Europe.",
        ],
      },
      {
        heading: "Interview the proposed team",
        text: "Pick one project and ask which parts the agency delivered, who made the difficult decisions and whether those people would work on your app. Ask a former client what happened the first time a release went wrong. That answer can tell you who takes responsibility when several suppliers are involved.",
      },
      {
        heading: "Give everyone the same change request",
        text: "Suppose a customer switches from Dutch to French after booking an appointment. The reminder is already scheduled. Ask where the language preference lives, who changes the reminder and how the team would check the result. Listen for questions about the booking system and the people approving translations.",
        bullets: [
          "Record who owns the app, backend and customer communications for this change.",
          "Ask which work falls outside the quote and who can approve the extra cost.",
          "Confirm who can explain an incident to your support team in its working language.",
        ],
      },
      {
        heading: "Make the deciding evidence explicit",
        text: "For each requirement, mark what you saw in a demo, what a reference confirmed and what remains a promise. If a capability is essential and still unproven, agree on a small demonstration and a pass condition before committing to the full build.",
      },
    ],
    resources: [
      { label: "ACA Group", href: "/companies/aca-group" },
      { label: "Easy Street", href: "/companies/easy-street" },
      { label: "In The Pocket", href: "/companies/in-the-pocket" },
      { label: "All companies in the directory", href: "/companies" },
      {
        label: "How to hand an existing app over to a new team",
        href: "/guides/react-native-app-takeover",
      },
    ],
    service: {
      label: "Explore Easy Street’s app development services",
      path: "/services/app-development",
      placement: "guide_agency",
    },
  },
  {
    slug: "react-native-app-cost-belgium",
    title: "How to budget for a React Native app in Belgium",
    summary:
      "Compare quotes in euros over the same period. Separate the cost of getting into both stores from the cost of running the app for its first year.",
    sections: [
      {
        heading: "Price a complete booking",
        text: "Consider two quotes for the same three screens. One assumes your system already returns available slots and confirms a booking. The other includes building that service and a way for staff to close a slot. The difference could sit entirely outside the mobile app.",
        bullets: [
          "Give both suppliers a sample response from the booking system.",
          "Specify what customers should see if two people choose the last slot.",
          "Name the person who will test the result in the staff calendar.",
        ],
      },
      {
        heading: "Build a first-year total",
        text: "Use the same twelve months after launch for every quote. Add the one-off build and launch costs, twelve months of fixed fees, expected usage charges and your own team’s work. Put all quotes on the same VAT basis. Leave missing items marked as unknown until someone prices them.",
        bullets: [
          "One-off work can include design, integrations, data migration, translation, device testing and store submission.",
          "Recurring work can include support cover, dependency updates and compatibility testing for new operating systems.",
          "For usage fees, multiply the expected number of billable events by the quoted unit price. Check minimum fees and included volumes first.",
        ],
      },
      {
        heading: "Run the numbers twice",
        text: "If you expect 2,000 bookings a month and send two text messages per booking, budget for 48,000 messages a year. At twice the volume, ask for a quote covering 96,000. These are sample volumes. Use your own cancellation and reminder patterns to refine them.",
      },
      {
        heading: "Choose what to defer",
        text: "Ask for a second estimate with rescheduling handled by the existing help desk. Compare the saving with the expected number of calls multiplied by the cost per call. If the saving disappears in a few months, self-service rescheduling may belong in the first release.",
      },
    ],
    resources: [
      { label: "Compare the scope of Belgian app projects", href: "/projects" },
      { label: "Find companies to request estimates from", href: "/companies" },
    ],
    service: {
      label: "See Easy Street’s 16-day booking app example",
      path: "/app-cost",
      placement: "guide_cost",
    },
  },
  {
    slug: "react-native-vs-flutter",
    title: "React Native or Flutter for your next app?",
    summary:
      "Decide which framework your team can maintain by testing a difficult integration and a routine product change on both iOS and Android.",
    sections: [
      {
        heading: "Start with the team that will inherit the app",
        text: "React Native uses React and JavaScript, and its core components map to native views. Flutter uses Dart and usually draws its own widgets. A React team can bring familiar ways of managing data and state to React Native. A team already shipping Flutter apps can reuse its Dart code, widgets and release experience.",
        bullets: [
          "If a proposal counts on reusing a React website, ask to see which modules work on mobile and which screens need rebuilding.",
          "If a proposal counts on a shared Flutter design system, ask to see it handle text scaling and navigation on both platforms.",
        ],
      },
      {
        heading: "Check the integration that could decide it",
        text: "Suppose the app must read a badge using a supplier’s mobile SDK. Ask the supplier which integrations it supports, then have the team demonstrate a read on real phones. If the supplier ships only iOS and Android libraries, find out who will maintain the code connecting those libraries to your framework.",
      },
      {
        heading: "Use the same acceptance test",
        text: "Give each team the same devices, sample data and time limit. Use release builds and agree on a maximum acceptable wait for a badge read before the trial. Include a second task after the first demo so you can see how much effort a small change takes.",
        bullets: [
          "Read a badge, cancel halfway through and try again without restarting the app.",
          "Repeat with larger text and a screen reader. Check that the result is announced.",
          "Add a new error returned by the supplier and record which files, tests and platform builds need changes.",
        ],
      },
      {
        heading: "Write down what would change your choice",
        text: "If only one option passes a mandatory device test, price the work needed to close the gap before comparing bids. If both pass, favour the team that can demonstrate a routine update and name a maintainer for every custom integration. Revisit the choice if the device supplier changes its support policy.",
      },
    ],
    resources: [
      {
        label: "React Native core and native components",
        href: "https://reactnative.dev/docs/intro-react-native-components",
      },
      {
        label: "Flutter architectural overview",
        href: "https://docs.flutter.dev/resources/architectural-overview",
      },
    ],
    service: {
      label: "See how Easy Street builds with React Native",
      path: "/services/app-development",
      placement: "guide_flutter",
    },
  },
  {
    slug: "react-native-app-takeover",
    title: "How to hand over a React Native app to a new team",
    summary:
      "Keep the outgoing team available until the incoming team can build, distribute and support an update under your organisation’s control.",
    sections: [
      {
        heading: "Find out who controls the store listings",
        text: "Check the organisations shown in App Store Connect and Google Play Console. If your company already controls both listings, you may only need to change team access. If the outgoing agency holds a listing, check the relevant store’s transfer requirements together before agreeing on a handover date.",
        bullets: [
          "Match each live listing to its app identifier, version, build number and source revision.",
          "List the owners of signing, build automation, backend hosting, domains, push notifications and crash reports.",
          "Record who pays each bill and who can restore access if the main contact leaves.",
        ],
      },
      {
        heading: "Rehearse the next update",
        text: "Have an incoming developer start from a clean checkout and build both apps using the written instructions. Make a harmless visible change in a test build. Distribute it through TestFlight and a Google Play internal test track. Ask a tester with the previous version installed to update in place.",
        bullets: [
          "Check that saved settings and local records survive the update.",
          "Open a link from an email and receive a test notification.",
          "Confirm the new team can find a test error under the correct build number.",
        ],
      },
      {
        heading: "Give one team responsibility for the first release",
        text: "Name the person who decides whether to proceed, pause distribution or prepare a corrective update. Agree on a signal to watch, such as failed sign-ins, and compare it with the previous version. Keep a contact at the outgoing agency available for questions about undocumented behaviour.",
      },
      {
        heading: "Close access without breaking automation",
        text: "Move scheduled jobs and builds off personal accounts before removing them. Replace shared credentials through the relevant provider, verify the next automated run and remove obsolete permissions. Record outstanding exceptions with an owner and an expiry date.",
      },
    ],
    resources: [
      {
        label: "What to check in a React Native code audit",
        href: "/guides/react-native-code-audit",
      },
      {
        label: "Apple’s app transfer overview",
        href: "https://developer.apple.com/help/app-store-connect/transfer-an-app/overview-of-app-transfer/",
      },
      {
        label: "Google Play’s app transfer checklist",
        href: "https://support.google.com/googleplay/android-developer/answer/6230247?hl=en",
      },
    ],
    service: {
      label: "Explore a pre-takeover code audit with Easy Street",
      path: "/services/code-audit",
      placement: "guide_takeover",
    },
  },
  {
    slug: "react-native-code-audit",
    title: "What to ask for in a React Native code audit",
    summary:
      "Commission a review that answers a specific decision, such as whether an upcoming release can safely change how the app stores unfinished work.",
    sections: [
      {
        heading: "Define the decision and the evidence",
        text: "Imagine field staff save inspection reports offline. The next release changes the format of a saved draft. Ask whether an inspector can update the app mid-shift and still submit yesterday’s work. That gives the reviewer a concrete reason to inspect storage, migration and synchronisation together.",
        bullets: [
          "Supply the live and proposed source revisions, test builds and anonymised sample drafts.",
          "Identify the oldest app version still in use and the devices staff carry.",
          "Agree whether the reviewer can inspect the server and run tests on devices. Record any limits in the report.",
        ],
      },
      {
        heading: "Ask for a finding you can reproduce",
        text: "A useful finding would explain that a draft created offline in the previous version loses its photo after an update. It would name the builds and device, show the steps and identify the point where the photo reference disappears. This is a hypothetical example of the level of detail to request.",
        bullets: [
          "Separate what the reviewer observed from what they suspect caused it.",
          "Estimate how many users could encounter the issue and whether lost work can be recovered.",
          "Describe the smallest repair and a test that fails before the repair and passes afterwards.",
        ],
      },
      {
        heading: "Decide what blocks the release",
        text: "If the test confirms permanent data loss, hold the migration until a fix passes the upgrade test. A slow draft list might wait if staff can still finish a shift. Ask the reviewer to explain each priority in terms of user impact, likelihood and available workarounds.",
      },
      {
        heading: "Agree on a retest",
        text: "Give each accepted finding an owner. For the photo example, repeat the upgrade offline, reconnect and verify that the server received the draft and its attachment exactly once. Keep the sample draft as a regression test. Mark any untested versions explicitly so the release owner knows where uncertainty remains.",
      },
    ],
    resources: [
      { label: "Find React Native companies in Belgium", href: "/companies" },
    ],
    service: {
      label: "Review Easy Street’s code audit scope",
      path: "/services/code-audit",
      placement: "guide_audit",
    },
  },
  {
    slug: "belgian-react-native-apps",
    title: "Four Belgian React Native apps and what to learn from them",
    summary:
      "A bike locker, a heating controller, a mobile subscription and a loyalty card each suggest a different question to bring to a product workshop.",
    sections: [
      {
        heading: "Open-to connects a screen to a physical lock",
        text: "Easy Street built Open-to for Wolters-MABEG so people can open public bike lockers. For a similar project, draw two timelines side by side. On one, record what the phone displays. On the other, record what the lock actually does. What should the rider see if the phone loses contact just as the door opens?",
      },
      {
        heading: "Onecta brings different devices into one app",
        text: "In The Pocket worked with Daikin Europe to combine controls for several product lines in one React Native app. Pick the oldest and newest devices you support. If only one of them has a particular setting, how will customers know which device they are changing?",
      },
      {
        heading: "My Viking gives usage figures a time dimension",
        text: "Mobile Vikings customers can check their balance and usage. The directory credits ACA Group for work on My Viking. For a similar account dashboard, ask the billing team when a figure becomes final. Sketch what the customer sees when the app has just refreshed but the underlying usage data is several hours old.",
      },
      {
        heading: "UiTPAS turns a visit into points",
        text: "icapps built the React Native MVP for publiq. Visitors scan a QR code to collect points at a venue. Ask your team to sketch what happens if a visitor scans twice because the first confirmation is slow. What should the visitor see, and what should the venue record?",
      },
      {
        heading: "Use these examples in a supplier interview",
        text: "These credits come from the directory and the agencies’ published case studies. They leave open who maintains each app today and which parts still use React Native. The scenarios above are design questions for your own app. Ask the supplier which versions and features it worked on and what it learned after launch.",
      },
    ],
    resources: [
      { label: "Open-to project", href: "/projects/open-to" },
      {
        label: "In The Pocket on Onecta",
        href: "https://www.inthepocket.com/work/daikin",
      },
      { label: "My Viking project", href: "/projects/my-viking" },
      {
        label: "icapps on the UiTPAS MVP",
        href: "https://www.icapps.com/work/publiq-uitpas",
      },
    ],
    service: {
      label: "See more apps built by Easy Street",
      path: "/work",
      placement: "guide_apps",
    },
  },
];
