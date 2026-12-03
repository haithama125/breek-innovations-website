import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
  renderToBuffer,
} from "@react-pdf/renderer";
import type { ReportCopy, Scores } from "./types";

const COLORS = {
  ink: "#13201A",
  body: "#4D5A51",
  muted: "#6B776F",
  mutedDark: "#9FB8A7",
  hairline: "#DCE3DA",
  hairlineSoft: "#E6EBE4",
  page: "#F5F6F0",
  tint: "#EDF3EC",
  tint2: "#F1F5EF",
  greenDeep: "#123222",
  green700: "#245638",
  green600: "#2E6B47",
  green500: "#4C8A62",
  green300: "#9FD0AE",
};

const styles = StyleSheet.create({
  page: {
    paddingTop: 36,
    paddingHorizontal: 42,
    paddingBottom: 32,
    backgroundColor: "#FFFFFF",
    color: COLORS.ink,
    fontFamily: "Helvetica",
    fontSize: 10,
    lineHeight: 1.4,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.hairline,
    paddingBottom: 14,
  },
  brand: {
    fontFamily: "Helvetica-Bold",
    fontSize: 16,
    letterSpacing: -0.4,
    color: COLORS.ink,
  },
  headerRight: {
    flexDirection: "column",
    alignItems: "flex-end",
  },
  reportKicker: {
    fontFamily: "Helvetica-Bold",
    fontSize: 9,
    letterSpacing: 1.6,
    color: COLORS.green600,
  },
  reportDate: {
    marginTop: 3,
    fontSize: 9,
    color: COLORS.muted,
  },

  businessBlock: {
    marginTop: 18,
  },
  businessName: {
    fontFamily: "Helvetica-Bold",
    fontSize: 24,
    letterSpacing: -0.8,
    color: COLORS.ink,
  },
  businessMeta: {
    marginTop: 4,
    fontSize: 10,
    color: COLORS.body,
  },

  scoreCard: {
    marginTop: 20,
    flexDirection: "row",
    alignItems: "stretch",
    borderWidth: 1,
    borderColor: COLORS.hairline,
    borderRadius: 10,
    overflow: "hidden",
  },
  scoreLeft: {
    paddingVertical: 20,
    paddingHorizontal: 22,
    backgroundColor: COLORS.greenDeep,
    color: "#F0F4EF",
    flexDirection: "column",
    justifyContent: "center",
    minWidth: 150,
  },
  scoreLabel: {
    fontFamily: "Helvetica-Bold",
    fontSize: 8,
    letterSpacing: 1.6,
    color: COLORS.green300,
  },
  scoreGradeRow: {
    marginTop: 4,
    flexDirection: "row",
    alignItems: "baseline",
  },
  scoreGrade: {
    fontFamily: "Helvetica-Bold",
    fontSize: 42,
    letterSpacing: -2,
    color: "#F0F4EF",
    lineHeight: 1,
  },
  scoreNum: {
    marginLeft: 10,
    fontFamily: "Helvetica-Bold",
    fontSize: 20,
    color: "#F0F4EF",
  },
  scoreDenom: {
    fontFamily: "Helvetica",
    fontSize: 12,
    color: COLORS.mutedDark,
  },
  scoreRight: {
    flex: 1,
    padding: 18,
    justifyContent: "center",
  },
  headlineText: {
    fontFamily: "Helvetica-Bold",
    fontSize: 12,
    lineHeight: 1.4,
    color: COLORS.ink,
    letterSpacing: -0.2,
  },
  momentumText: {
    marginTop: 8,
    fontSize: 9.5,
    color: COLORS.body,
    lineHeight: 1.45,
  },

  subscores: {
    marginTop: 18,
  },
  subscoreRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  subscoreLabel: {
    width: 95,
    fontSize: 9.5,
    color: COLORS.ink,
    fontFamily: "Helvetica-Bold",
  },
  subscoreBarTrack: {
    flex: 1,
    height: 8,
    backgroundColor: COLORS.hairlineSoft,
    borderRadius: 4,
    overflow: "hidden",
  },
  subscoreBarFill: {
    height: 8,
    backgroundColor: COLORS.green600,
  },
  subscoreValue: {
    width: 42,
    textAlign: "right",
    fontSize: 9.5,
    fontFamily: "Helvetica-Bold",
    color: COLORS.ink,
    marginLeft: 8,
  },

  weakSection: {
    marginTop: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.hairline,
    paddingBottom: 6,
  },
  sectionTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 12,
    letterSpacing: -0.2,
    color: COLORS.ink,
  },
  sectionHint: {
    fontSize: 8.5,
    color: COLORS.muted,
    letterSpacing: 0.4,
  },

  weakItem: {
    flexDirection: "row",
    marginTop: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.hairlineSoft,
  },
  weakItemLast: {
    borderBottomWidth: 0,
  },
  weakNumber: {
    width: 28,
    fontFamily: "Helvetica-Bold",
    fontSize: 16,
    color: COLORS.green600,
    letterSpacing: -0.4,
  },
  weakBody: {
    flex: 1,
  },
  weakTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10.5,
    color: COLORS.ink,
    letterSpacing: -0.1,
  },
  weakImpact: {
    marginTop: 3,
    fontSize: 9.5,
    color: COLORS.body,
    lineHeight: 1.45,
  },
  fixRow: {
    marginTop: 6,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  tierBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    backgroundColor: COLORS.tint,
    borderRadius: 3,
    marginRight: 7,
  },
  tierBadgeText: {
    fontFamily: "Helvetica-Bold",
    fontSize: 7.5,
    letterSpacing: 1.1,
    color: COLORS.green600,
  },
  fixText: {
    flex: 1,
    fontSize: 9.5,
    color: COLORS.ink,
    lineHeight: 1.45,
  },

  footer: {
    marginTop: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.hairline,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  footerLeft: {
    flex: 1,
    paddingRight: 20,
  },
  footerTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 11,
    color: COLORS.ink,
    letterSpacing: -0.2,
  },
  footerText: {
    marginTop: 3,
    fontSize: 9,
    color: COLORS.body,
    lineHeight: 1.45,
  },
  footerContact: {
    fontSize: 8.5,
    color: COLORS.muted,
    textAlign: "right",
    lineHeight: 1.5,
  },
});

type ReportPDFData = {
  businessName: string;
  primaryType: string;
  address: string;
  scores: Scores;
  copy: ReportCopy;
  date: Date;
};

function formatDate(d: Date): string {
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.subscoreRow}>
      <Text style={styles.subscoreLabel}>{label}</Text>
      <View style={styles.subscoreBarTrack}>
        <View style={[styles.subscoreBarFill, { width: `${value}%` }]} />
      </View>
      <Text style={styles.subscoreValue}>{value}</Text>
    </View>
  );
}

function ReportDocument({ data }: { data: ReportPDFData }) {
  const { businessName, primaryType, address, scores, copy, date } = data;
  const metaLine = [primaryType, address].filter(Boolean).join(" · ");

  return (
    <Document
      title={`Visibility Report — ${businessName}`}
      author="Breek Innovations"
    >
      <Page size="LETTER" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.brand}>breek</Text>
          <View style={styles.headerRight}>
            <Text style={styles.reportKicker}>VISIBILITY REPORT</Text>
            <Text style={styles.reportDate}>{formatDate(date)}</Text>
          </View>
        </View>

        <View style={styles.businessBlock}>
          <Text style={styles.businessName}>{businessName}</Text>
          {metaLine ? (
            <Text style={styles.businessMeta}>{metaLine}</Text>
          ) : null}
        </View>

        <View style={styles.scoreCard}>
          <View style={styles.scoreLeft}>
            <Text style={styles.scoreLabel}>OVERALL VISIBILITY</Text>
            <View style={styles.scoreGradeRow}>
              <Text style={styles.scoreGrade}>{scores.grade}</Text>
              <Text style={styles.scoreNum}>
                {scores.overall}
                <Text style={styles.scoreDenom}>/100</Text>
              </Text>
            </View>
          </View>
          <View style={styles.scoreRight}>
            <Text style={styles.headlineText}>{copy.headline}</Text>
            {copy.momentum ? (
              <Text style={styles.momentumText}>{copy.momentum}</Text>
            ) : null}
          </View>
        </View>

        <View style={styles.subscores}>
          <ScoreBar label="Google Search" value={scores.search} />
          <ScoreBar label="Google Maps" value={scores.maps} />
          <ScoreBar label="Website" value={scores.website} />
          <ScoreBar label="AI Search" value={scores.ai} />
        </View>

        <View style={styles.weakSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Top 3 weak points — and how we fix them
            </Text>
            <Text style={styles.sectionHint}>ranked by impact</Text>
          </View>

          {copy.weakPoints.map((wp, i) => (
            <View
              key={i}
              style={
                i === copy.weakPoints.length - 1
                  ? [styles.weakItem, styles.weakItemLast]
                  : styles.weakItem
              }
            >
              <Text style={styles.weakNumber}>0{i + 1}</Text>
              <View style={styles.weakBody}>
                <Text style={styles.weakTitle}>{wp.weakPoint}</Text>
                <Text style={styles.weakImpact}>{wp.impact}</Text>
                <View style={styles.fixRow}>
                  <View style={styles.tierBadge}>
                    <Text style={styles.tierBadgeText}>
                      {wp.tier.toUpperCase()}
                    </Text>
                  </View>
                  <Text style={styles.fixText}>{wp.fix}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <View style={styles.footerLeft}>
            <Text style={styles.footerTitle}>Ready to fix these?</Text>
            <Text style={styles.footerText}>
              Reply to this email or book a free 30-minute strategy call with a
              senior strategist.
            </Text>
          </View>
          <Text style={styles.footerContact}>
            hello@breek-innovations.com{"\n"}
            breek-innovations.com
          </Text>
        </View>
      </Page>
    </Document>
  );
}

export async function renderReportPDF(data: ReportPDFData): Promise<Buffer> {
  return renderToBuffer(<ReportDocument data={data} />);
}
