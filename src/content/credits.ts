import { service, type Project } from "./directory";

export function caseStudy({ source }: Project) {
  const original = source.caseStudy ?? source.reactNative;
  const href = original.startsWith("https://www.easystreet.be/work/")
    ? service(new URL(original).pathname, "project_case")
    : original;
  const kind = original.includes("/blog/") ? "article" : "case study";
  return { ...source, original, href, kind };
}

export const companyCredits: Record<
  string,
  { project: string; detail: string }
> = {
  "aca-group": {
    project: "my-viking",
    detail:
      "Before rebuilding My Viking, ACA Group updated the existing app to support new products and older devices. The team then ran workshops with Mobile Vikings to define the requirements for the React Native version.",
  },
  "colruyt-group": {
    project: "xtra",
    detail:
      "Several teams work on Xtra at the same time. In The Pocket describes a central design system that keeps their screens consistent and builds in accessibility by default.",
  },
  "daikin-europe": {
    project: "onecta",
    detail:
      "Suppliers managed some of Daikin Europe’s earlier systems, which limited its control and slowed updates. With In The Pocket, it moved to one app and one cloud platform for its connected devices.",
  },
  "easy-street": {
    project: "open-to",
    detail:
      "Easy Street stayed on after launching Open-to for Wolters-MABEG. The studio tracks failed locker requests in Sentry and uses EAS Build to release the same Expo codebase on iOS and Android.",
  },
  "fabrique-fantastique": {
    project: "connext",
    detail:
      "Fabrique Fantastique commissioned Easy Street to build a guest-only catalogue for CONNEXT. Fabrique Fantastique published the app on Google Play in September 2022 and updated it in September 2023.",
  },
  fednot: {
    project: "izimi",
    detail:
      "Fednot created Izimi for both citizens and notary offices. To decide which features to prioritise after launch, Fednot worked with In The Pocket, drawing on interviews with notaries and their staff.",
  },
  icapps: {
    project: "uitpas",
    detail:
      "icapps started with workshops and a design of the ideal UiTPAS app, then agreed on a smaller first version with publiq. The team kept working on the app after launch.",
  },
  "in-the-pocket": {
    project: "multipharma",
    detail:
      "In The Pocket interviewed both patients and pharmacists before deciding which features to build for Multipharma. The team designed the chat with both groups and delivered the mobile app and web portal in five months.",
  },
  "mobile-vikings": {
    project: "my-viking",
    detail:
      "Mobile Vikings’ designers worked with ACA Group to make navigation consistent across My Viking. Choosing React Native also made it easier for the operator’s web developers to maintain the app themselves.",
  },
  multipharma: {
    project: "multipharma",
    detail:
      "Multipharma asked In The Pocket to rebuild its ageing app so patients could talk to their own pharmacist between visits. The team considered larger text and screen readers from the start.",
  },
  publiq: {
    project: "uitpas",
    detail:
      "publiq noticed that many cardholders weren’t exchanging their points for rewards. It asked icapps to rethink an outdated app and make the benefits easier to find.",
  },
  "wolters-mabeg": {
    project: "open-to",
    detail:
      "Wolters-MABEG supplies the connected locks behind Open-to. Easy Street built the app to send requests to the lock platform over the internet, so cyclists can open a locker without pairing their phone over Bluetooth.",
  },
};

export const projectCredits: Record<string, string> = {
  connext:
    "To help guests find a project between sessions, Easy Street made the catalogue searchable by person, company or title. Guests could set a reminder from the same page where they watched the trailer.",
  djlingo:
    "Bluetooth headphones can delay the beat enough to make an accurate tap look late. Easy Street built Djlingo to measure the delay on speakers and Bluetooth headphones and factor it into the timing of every tap.",
  izimi:
    "In The Pocket worked with Fednot to fix the bugs blocking Izimi’s return to the app stores and redesigned the interface. The React Native app lets people sign in to their digital vault with itsme.",
  multipharma:
    "In The Pocket used React Native to rebuild the mobile app in five months. The same team also developed the web portal. Patients could photograph a prescription to add an item to a reservation, and the pharmacy could see what to prepare as soon as the order arrived.",
  "my-viking":
    "Adding a new product used to mean changing two separate apps. ACA Group rebuilt My Viking around one React Native codebase for iOS and Android. The new version also gave customers a dedicated screen for choosing a SIM.",
  nuanza:
    "Easy Street built Nuanza to calculate the colour season from colour values measured in the photo. Artificial light or heavy makeup can skew those measurements, so Nuanza flags less reliable results and shows how undertone, depth, clarity and contrast shaped the match.",
  onecta:
    "Daikin Europe had separate apps for its heating and cooling products, each with its own backend. In The Pocket brought them together in one React Native app with a reusable design system and tested it on real and simulated devices.",
  "open-to":
    "A cyclist’s login can expire while their bike is locked away. Easy Street built the React Native app to queue pending requests, renew the login in the background and retry those requests once the session is valid again.",
  reframe:
    "Easy Street keeps the journal database on the phone. According to the studio, the server analyses a submitted thought without retaining it. Before Reframe displays a response, code checks the wording against a set of rules.",
  skina:
    "Easy Street separates what the vision model sees from how Skina calculates a score. The model describes visible features and estimates hydration. The studio’s code combines those findings with an optional age range, so identical inputs produce the same score.",
  uitpas:
    "icapps interviewed cardholders, local governments and cultural centres before deciding what to build. The first React Native version connects to the user’s UiTPAS account and lets them scan a QR code to earn points.",
  xtra: "In The Pocket helps Colruyt Group develop Xtra in React Native. The app uses the phone’s own biometrics, so customers can pay for their groceries securely.",
};
