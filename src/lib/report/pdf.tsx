import {
  Document,
  Font,
  Page,
  StyleSheet,
  Text,
  View,
  renderToBuffer,
} from "@react-pdf/renderer";
import { CONTACT_EMAIL } from "../config";
import { serviceById } from "../services";
import { REPORT_NAME, SITE_NAME, SITE_URL } from "../site";
import { SOURCES, confidenceNote } from "./audience";
import { SUBSCORES } from "./scoring";
import type {
  AudienceEstimate,
  PlatformPresence,
  ReportCopy,
  Scores,
  SocialPresence,
} from "./types";

// Keep whole words together. Only a token too long to fit a narrow column
// (a pasted link, for example) is allowed to break, in plain chunks.
Font.registerHyphenationCallback((word: string) =>
  word.length > 22 ? (word.match(/.{1,11}/g) ?? [word]) : [word],
);

const COLORS = {
  ink: "#13201A",
  body: "#4D5A51",
  muted: "#6B776F",
  mutedDark: "#9FB8A7",
  hairline: "#DCE3DA",
  hairlineSoft: "#E6EBE4",
  tint: "#EDF3EC",
  tint2: "#F1F5EF",
  greenDeep: "#123222",
  green800: "#1A402C",
  green700: "#245638",
  green600: "#2E6B47",
  green300: "#9FD0AE",
  onDark: "#F0F4EF",
  onDarkSoft: "#C7D9CC",
};

const styles = StyleSheet.create({
  page: {
    paddingTop: 20,
    paddingHorizontal: 40,
    paddingBottom: 18,
    backgroundColor: "#FFFFFF",
    color: COLORS.ink,
    fontFamily: "Helvetica",
    fontSize: 8.5,
    lineHeight: 1.35,
    flexDirection: "column",
  },

  /* Header */
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.hairline,
    paddingBottom: 9,
  },
  brand: {
    fontFamily: "Helvetica-Bold",
    fontSize: 15,
    letterSpacing: -0.4,
    color: COLORS.ink,
    lineHeight: 1,
  },
  headerRight: { flexDirection: "column", alignItems: "flex-end" },
  kicker: {
    fontFamily: "Helvetica-Bold",
    fontSize: 7.5,
    letterSpacing: 1.4,
    color: COLORS.green600,
    lineHeight: 1.2,
  },
  reportDate: { marginTop: 2, fontSize: 7.5, color: COLORS.muted, lineHeight: 1.2 },

  /* Business */
  businessBlock: { marginTop: 9 },
  businessName: {
    fontFamily: "Helvetica-Bold",
    letterSpacing: -0.6,
    color: COLORS.ink,
    lineHeight: 1.15,
    maxLines: 2,
    textOverflow: "ellipsis",
  },
  businessMeta: {
    marginTop: 3,
    fontSize: 8.5,
    color: COLORS.body,
    maxLines: 1,
    textOverflow: "ellipsis",
  },

  /* Missing-audience block */
  hero: {
    marginTop: 11,
    flexDirection: "row",
    backgroundColor: COLORS.greenDeep,
    borderRadius: 10,
    paddingVertical: 15,
    paddingHorizontal: 18,
  },
  heroLeft: { width: 124, paddingRight: 16, justifyContent: "center" },
  heroKicker: {
    fontFamily: "Helvetica-Bold",
    fontSize: 7,
    letterSpacing: 1.4,
    color: COLORS.green300,
    lineHeight: 1.2,
  },
  heroNumber: {
    marginTop: 2,
    fontFamily: "Helvetica-Bold",
    fontSize: 46,
    letterSpacing: -2,
    color: COLORS.onDark,
    lineHeight: 1,
  },
  heroTrack: {
    marginTop: 7,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.green700,
    overflow: "hidden",
  },
  heroTrackFill: { height: 6, backgroundColor: COLORS.green300 },
  heroTrackLabel: {
    marginTop: 4,
    fontSize: 6.8,
    color: COLORS.onDarkSoft,
    lineHeight: 1.25,
  },
  heroRight: {
    flex: 1,
    justifyContent: "center",
    borderLeftWidth: 1,
    borderLeftColor: COLORS.green800,
    paddingLeft: 16,
  },
  heroSentence: {
    fontFamily: "Helvetica-Bold",
    fontSize: 13.5,
    letterSpacing: -0.3,
    color: COLORS.onDark,
    lineHeight: 1.22,
  },
  heroDetail: {
    marginTop: 6,
    fontSize: 8.5,
    color: COLORS.onDarkSoft,
    lineHeight: 1.4,
  },
  heroCaveat: {
    marginTop: 5,
    fontSize: 7.5,
    color: COLORS.green300,
    lineHeight: 1.35,
  },

  /* Score + platforms row */
  rowB: { marginTop: 8, flexDirection: "row" },
  card: {
    borderWidth: 1,
    borderColor: COLORS.hairline,
    borderRadius: 10,
  },
  scoreCard: { flex: 1.32, flexDirection: "row", overflow: "hidden" },
  scoreLeft: {
    width: 98,
    backgroundColor: COLORS.tint,
    paddingVertical: 12,
    paddingHorizontal: 12,
    justifyContent: "center",
  },
  microLabel: {
    fontFamily: "Helvetica-Bold",
    fontSize: 6.3,
    letterSpacing: 1,
    color: COLORS.green600,
    lineHeight: 1.3,
  },
  grade: {
    marginTop: 5,
    fontFamily: "Helvetica-Bold",
    fontSize: 34,
    letterSpacing: -1.5,
    color: COLORS.ink,
    lineHeight: 1,
  },
  scoreNum: {
    marginTop: 3,
    fontFamily: "Helvetica-Bold",
    fontSize: 12,
    color: COLORS.ink,
    lineHeight: 1.1,
  },
  scoreDenom: { fontFamily: "Helvetica", fontSize: 8.5, color: COLORS.muted },
  scoreRight: { flex: 1, paddingVertical: 11, paddingHorizontal: 13, justifyContent: "center" },
  barRow: { marginTop: 6.5 },
  barRowFirst: { marginTop: 0 },
  barHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end" },
  barLabel: { fontFamily: "Helvetica-Bold", fontSize: 7.8, color: COLORS.ink, lineHeight: 1.2 },
  barValue: { fontFamily: "Helvetica-Bold", fontSize: 7.8, color: COLORS.ink, lineHeight: 1.2 },
  barTrack: {
    marginTop: 2.5,
    height: 4.5,
    borderRadius: 2.25,
    backgroundColor: COLORS.hairlineSoft,
    overflow: "hidden",
  },
  barFill: { height: 4.5, backgroundColor: COLORS.green600 },

  platformCard: { flex: 1, marginLeft: 10, paddingVertical: 11, paddingHorizontal: 13 },
  platformRow: { marginTop: 5, flexDirection: "row", alignItems: "center" },
  dot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  dotOn: { backgroundColor: COLORS.green600 },
  dotOff: { borderWidth: 1, borderColor: COLORS.mutedDark },
  platformName: {
    width: 56,
    fontFamily: "Helvetica-Bold",
    fontSize: 8.2,
    color: COLORS.ink,
    lineHeight: 1.2,
  },
  platformStatus: { flex: 1, fontSize: 7.8, color: COLORS.body, lineHeight: 1.2 },
  platformStatusOn: { color: COLORS.green700 },
  platformNote: {
    marginTop: 7,
    fontSize: 6.8,
    color: COLORS.muted,
    lineHeight: 1.3,
    maxLines: 3,
    textOverflow: "ellipsis",
  },

  /* What is working */
  working: {
    marginTop: 9,
    backgroundColor: COLORS.tint2,
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 13,
  },
  headline: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9.8,
    letterSpacing: -0.15,
    color: COLORS.ink,
    lineHeight: 1.3,
  },
  workingRow: { marginTop: 5, flexDirection: "row" },
  workingLabel: { width: 82, paddingTop: 1.5 },
  workingText: { flex: 1, fontSize: 8.5, color: COLORS.body, lineHeight: 1.35 },

  /* Fixes */
  fixes: { marginTop: 9, flexGrow: 1, flexDirection: "column" },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.hairline,
    paddingBottom: 5,
  },
  sectionTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 11,
    letterSpacing: -0.2,
    color: COLORS.ink,
    lineHeight: 1.1,
  },
  sectionHint: { fontSize: 7.2, color: COLORS.muted, lineHeight: 1.2 },
  fixRow: { marginTop: 8, flexGrow: 1, flexDirection: "row", alignItems: "stretch" },
  fixCard: {
    flex: 1,
    flexDirection: "column",
    borderWidth: 1,
    borderColor: COLORS.hairline,
    borderRadius: 8,
    paddingTop: 9,
    paddingHorizontal: 10,
    paddingBottom: 9,
  },
  fixCardGap: { marginLeft: 8 },
  fixNumber: {
    fontFamily: "Helvetica-Bold",
    fontSize: 12,
    letterSpacing: -0.3,
    color: COLORS.green600,
    lineHeight: 1,
  },
  fixTitle: {
    marginTop: 4,
    fontFamily: "Helvetica-Bold",
    fontSize: 9.2,
    letterSpacing: -0.1,
    color: COLORS.ink,
    lineHeight: 1.25,
    maxLines: 2,
    textOverflow: "ellipsis",
  },
  // Line caps keep the worst case (longest copy the model may return) on one
  // Letter page; typical copy never reaches them.
  fixImpact: {
    marginTop: 4,
    fontSize: 8.1,
    color: COLORS.body,
    lineHeight: 1.35,
    maxLines: 3,
    textOverflow: "ellipsis",
  },
  fixLabel: { marginTop: 7 },
  fixText: {
    marginTop: 2,
    fontSize: 8.1,
    color: COLORS.ink,
    lineHeight: 1.35,
    maxLines: 4,
    textOverflow: "ellipsis",
  },
  servicePush: { flexGrow: 1, minHeight: 7 },
  servicePill: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.tint,
    borderRadius: 3,
    paddingVertical: 3,
    paddingHorizontal: 6,
  },
  servicePillText: {
    fontFamily: "Helvetica-Bold",
    fontSize: 6.3,
    letterSpacing: 0.7,
    color: COLORS.green600,
    lineHeight: 1.2,
  },

  /* Method note */
  method: { marginTop: 9 },
  methodTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 7.4,
    color: COLORS.ink,
    lineHeight: 1.2,
  },
  methodText: { marginTop: 2.5, fontSize: 6.7, color: COLORS.muted, lineHeight: 1.36 },
  methodStrong: { fontFamily: "Helvetica-Bold", color: COLORS.body },

  /* Footer */
  footer: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.hairline,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  footerLeft: { flex: 1, paddingRight: 20 },
  footerTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9.5,
    letterSpacing: -0.2,
    color: COLORS.ink,
    lineHeight: 1.2,
  },
  footerText: { marginTop: 2, fontSize: 8, color: COLORS.body, lineHeight: 1.3 },
  footerContact: { fontSize: 7.8, color: COLORS.muted, textAlign: "right", lineHeight: 1.4 },
});

export type ReportPDFData = {
  businessName: string;
  primaryType: string;
  address: string;
  scores: Scores;
  copy: ReportCopy;
  audience: AudienceEstimate;
  social: SocialPresence;
  date: Date;
};

function formatDate(d: Date): string {
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatCount(n: number): string {
  return n.toLocaleString("en-US");
}

function clip(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

/** Long names step down in size so two lines are always enough. */
function nameFontSize(name: string): number {
  if (name.length <= 30) return 20;
  if (name.length <= 48) return 17;
  return 15;
}

function platformStatus(p: PlatformPresence, social: SocialPresence): string {
  if (p.found) {
    if (p.source === "website-link") return "Linked on your website";
    if (p.source === "listed-website") return "Listed as your website";
    return "Handle you gave us";
  }
  if (social.websiteCheck === "checked") return "No link on your website";
  if (social.websiteCheck === "failed") return "Could not check";
  return "No website to check";
}

/** Says exactly what was looked at, so "not found" is never over-read. */
function platformNote(social: SocialPresence): string {
  const host = clip(social.websiteHost ?? "your website", 34);
  switch (social.websiteCheck) {
    case "checked":
      return `We read ${host} for links to your profiles. We did not open the platforms themselves, so a profile with no link there will not show up.`;
    case "failed":
      return `${host} did not load for us, so we could not check it for links to your profiles.`;
    case "is-social-profile":
      return "The website on record for you is a social profile, so there was no separate site to check for links.";
    default:
      return "We found no website for your business, so there were no links to check. Not found here does not mean you have no profile.";
  }
}

function heroDetail(audience: AudienceEstimate): string {
  if (audience.people) {
    const { zip, adultsOnSocial, peopleMissed } = audience.people;
    return `About ${formatCount(adultsOnSocial)} adults in your ZIP code (${zip}) use Instagram, Facebook, TikTok or YouTube. Your content is probably not reaching about ${formatCount(peopleMissed)} of them.`;
  }
  return "That is the share of local adults on Instagram, Facebook, TikTok and YouTube that your content is probably not reaching right now.";
}

function ScoreBar({
  label,
  value,
  first,
}: {
  label: string;
  value: number;
  first: boolean;
}) {
  return (
    <View style={first ? [styles.barRow, styles.barRowFirst] : styles.barRow}>
      <View style={styles.barHead}>
        <Text style={styles.barLabel}>{label}</Text>
        <Text style={styles.barValue}>{value}</Text>
      </View>
      <View style={styles.barTrack}>
        <View style={[styles.barFill, { width: `${value}%` }]} />
      </View>
    </View>
  );
}

function ReportDocument({ data }: { data: ReportPDFData }) {
  const { scores, copy, audience, social, date } = data;
  const businessName = clip(data.businessName, 96) || "Your business";
  const metaLine = clip(
    [data.primaryType, data.address].filter(Boolean).join(" · "),
    130,
  );
  const caveat = confidenceNote(audience);
  const pew = SOURCES.platformUse;
  const siteHost = SITE_URL.replace(/^https?:\/\//, "");

  return (
    <Document
      title={`${REPORT_NAME}: ${businessName}`}
      author={SITE_NAME}
      subject={`${REPORT_NAME} for ${businessName}`}
    >
      <Page size="LETTER" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.brand}>breek</Text>
          <View style={styles.headerRight}>
            <Text style={styles.kicker}>{REPORT_NAME.toUpperCase()}</Text>
            <Text style={styles.reportDate}>{formatDate(date)}</Text>
          </View>
        </View>

        <View style={styles.businessBlock}>
          <Text
            style={[styles.businessName, { fontSize: nameFontSize(businessName) }]}
          >
            {businessName}
          </Text>
          {metaLine ? <Text style={styles.businessMeta}>{metaLine}</Text> : null}
        </View>

        <View style={styles.hero}>
          <View style={styles.heroLeft}>
            <Text style={styles.heroKicker}>ABOUT</Text>
            <Text style={styles.heroNumber}>{audience.missingPct}%</Text>
            <View style={styles.heroTrack}>
              <View
                style={[styles.heroTrackFill, { width: `${audience.reachPct}%` }]}
              />
            </View>
            <Text style={styles.heroTrackLabel}>
              Probably reaching about {audience.reachPct}%
            </Text>
          </View>
          <View style={styles.heroRight}>
            <Text style={styles.heroSentence}>
              You may be missing about {audience.missingPct}% of your local
              audience on social.
            </Text>
            <Text style={styles.heroDetail}>{heroDetail(audience)}</Text>
            {caveat ? <Text style={styles.heroCaveat}>{caveat}</Text> : null}
          </View>
        </View>

        <View style={styles.rowB}>
          <View style={[styles.card, styles.scoreCard]}>
            <View style={styles.scoreLeft}>
              <Text style={styles.microLabel}>SOCIAL VISIBILITY SCORE</Text>
              <Text style={styles.grade}>{scores.grade}</Text>
              <Text style={styles.scoreNum}>
                {scores.overall}
                <Text style={styles.scoreDenom}>/100</Text>
              </Text>
            </View>
            <View style={styles.scoreRight}>
              {SUBSCORES.map((s, i) => (
                <ScoreBar
                  key={s.key}
                  label={s.label}
                  value={scores[s.key]}
                  first={i === 0}
                />
              ))}
            </View>
          </View>

          <View style={[styles.card, styles.platformCard]}>
            <Text style={styles.microLabel}>WHERE WE FOUND YOU</Text>
            {social.platforms.map((p) => (
              <View key={p.platform} style={styles.platformRow}>
                <View style={[styles.dot, p.found ? styles.dotOn : styles.dotOff]} />
                <Text style={styles.platformName}>{p.label}</Text>
                <Text
                  style={
                    p.found
                      ? [styles.platformStatus, styles.platformStatusOn]
                      : styles.platformStatus
                  }
                >
                  {platformStatus(p, social)}
                </Text>
              </View>
            ))}
            <Text style={styles.platformNote}>{platformNote(social)}</Text>
          </View>
        </View>

        <View style={styles.working}>
          <Text style={styles.headline}>{clip(copy.headline, 140)}</Text>
          {copy.momentum ? (
            <View style={styles.workingRow}>
              <View style={styles.workingLabel}>
                <Text style={styles.microLabel}>WHAT IS WORKING</Text>
              </View>
              <Text style={styles.workingText}>{clip(copy.momentum, 150)}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.fixes}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>The 3 fixes we would make first</Text>
            <Text style={styles.sectionHint}>biggest gap first</Text>
          </View>
          <View style={styles.fixRow}>
            {copy.weakPoints.slice(0, 3).map((wp, i) => (
              <View
                key={i}
                style={i === 0 ? styles.fixCard : [styles.fixCard, styles.fixCardGap]}
              >
                <Text style={styles.fixNumber}>0{i + 1}</Text>
                <Text style={styles.fixTitle}>{clip(wp.weakPoint, 80)}</Text>
                <Text style={styles.fixImpact}>{clip(wp.impact, 135)}</Text>
                <Text style={[styles.microLabel, styles.fixLabel]}>THE FIX</Text>
                <Text style={styles.fixText}>{clip(wp.fix, 155)}</Text>
                <View style={styles.servicePush} />
                <View style={styles.servicePill}>
                  <Text style={styles.servicePillText}>
                    {serviceById(wp.service).name.toUpperCase()}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.method}>
          <Text style={styles.methodTitle}>How we estimated this</Text>
          <Text style={styles.methodText}>
            <Text style={styles.methodStrong}>
              This is an estimate, not a reading of your account analytics. We
              did not look inside your accounts.
            </Text>{" "}
            {audience.assumptions.join(" ")} The posting and video figures are
            Breek planning assumptions, not measurements, and the result is
            rounded to the nearest 5%. Source for platform use: {pew.publisher},
            {" “"}
            {pew.title}
            {"”"} ({formatDate(new Date(`${pew.published}T12:00:00Z`))}).
          </Text>
        </View>

        <View style={styles.footer}>
          <View style={styles.footerLeft}>
            <Text style={styles.footerTitle}>Want these fixed?</Text>
            <Text style={styles.footerText}>
              Reply to the email this report came with and we will walk you
              through it.
            </Text>
          </View>
          <Text style={styles.footerContact}>
            {CONTACT_EMAIL}
            {"\n"}
            {siteHost}
          </Text>
        </View>
      </Page>
    </Document>
  );
}

export async function renderReportPDF(data: ReportPDFData): Promise<Buffer> {
  return renderToBuffer(<ReportDocument data={data} />);
}
