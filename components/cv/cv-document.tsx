import path from "node:path";
import { Document, Font, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { Cv } from "@/lib/cv";
import { achievements } from "@/lib/cv";
import { education, experience, profile } from "@/lib/profile";

// BDO Grotesk, the site's face (SIL OFL; licence in app/fonts). react-pdf
// needs TTF, so the static TTFs live beside the code that reads them.
const fontDir = path.join(process.cwd(), "lib", "cv-fonts");
Font.register({
  family: "BDO Grotesk",
  fonts: [
    { src: path.join(fontDir, "BDOGrotesk-Regular.ttf"), fontWeight: 400 },
    { src: path.join(fontDir, "BDOGrotesk-Medium.ttf"), fontWeight: 500 },
    { src: path.join(fontDir, "BDOGrotesk-DemiBold.ttf"), fontWeight: 600 },
  ],
});
// Whole words only: ATS parsers and readers both trip on hyphenated breaks.
Font.registerHyphenationCallback((word) => [word]);

const INK = "#15171a";
const GRAPHITE = "#5b6168";
const RULE = "#d6dad7";
const BALLPOINT = "#2448b8";

const s = StyleSheet.create({
  page: {
    fontFamily: "BDO Grotesk",
    fontSize: 8.5,
    lineHeight: 1.2,
    color: INK,
    paddingTop: 24,
    paddingBottom: 18,
    paddingHorizontal: 30,
  },
  name: { fontSize: 19, fontWeight: 600, letterSpacing: -0.5, lineHeight: 1.1 },
  contact: { flexDirection: "row", flexWrap: "wrap", marginTop: 4, color: GRAPHITE },
  contactItem: { marginRight: 12 },
  link: { color: BALLPOINT, textDecoration: "none" },
  section: { marginTop: 7 },
  sectionTitle: {
    fontSize: 9.2,
    fontWeight: 600,
    paddingBottom: 2,
    borderBottomWidth: 1,
    borderBottomColor: INK,
    marginBottom: 3,
  },
  entry: { marginTop: 3.5 },
  row: { flexDirection: "row", justifyContent: "space-between" },
  strong: { fontWeight: 600 },
  muted: { color: GRAPHITE },
  bullets: { marginTop: 1.5 },
  bullet: { flexDirection: "row", marginTop: 0.6 },
  dot: { width: 8, color: GRAPHITE },
  bulletText: { flex: 1 },
  skill: { marginTop: 1 },
  hairline: { borderBottomWidth: 0.5, borderBottomColor: RULE },
});

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const my = (ym: string) => `${MONTHS[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`;
const range = (start: string, end?: string) => `${my(start)} to ${end ? my(end) : "now"}`;

/** Renders "**bold** plain" runs */
function Rich({ text }: { text: string }) {
  return (
    <Text style={s.bulletText}>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") ? (
          <Text key={i} style={s.strong}>
            {part.slice(2, -2)}
          </Text>
        ) : (
          part
        )
      )}
    </Text>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <View style={s.bullets}>
      {items.map((item) => (
        <View style={s.bullet} key={item} wrap={false}>
          <Text style={s.dot}>•</Text>
          <Rich text={item} />
        </View>
      ))}
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={s.section}>
      <Text style={s.sectionTitle} minPresenceAhead={40}>
        {title}
      </Text>
      {children}
    </View>
  );
}

export function CvDocument({ cv, baseUrl }: { cv: Cv; baseUrl: string }) {
  const site = baseUrl.replace(/^https?:\/\//, "");
  return (
    <Document
      title={`${profile.name}, ${cv.title}`}
      author={profile.name}
      subject={cv.title}
      keywords={profile.knowsAbout.join(", ")}
      creator={site}
      producer={site}
    >
      <Page size="LETTER" style={s.page}>
        <Text style={s.name}>{profile.name}</Text>
        <View style={s.contact}>
          <Text style={s.contactItem}>{profile.cvContact.phone}</Text>
          <Link style={[s.contactItem, s.link]} src={`mailto:${profile.cvContact.email}`}>
            {profile.cvContact.email}
          </Link>
          <Link style={[s.contactItem, s.link]} src={profile.links.linkedin.href}>
            LinkedIn
          </Link>
          <Link style={[s.contactItem, s.link]} src={profile.links.github.href}>
            {profile.links.github.href.replace("https://", "")}
          </Link>
          <Link style={[s.contactItem, s.link]} src={baseUrl}>
            {site}
          </Link>
        </View>

        <Section title="Education">
          <View style={s.row}>
            <Text style={s.strong}>{education.school}</Text>
            <Text>{education.location}</Text>
          </View>
          <View style={s.row}>
            <Text style={s.muted}>{education.degreeFull}</Text>
            <Text style={s.muted}>{range(education.start, education.end)}</Text>
          </View>
        </Section>

        <Section title="Experience">
          {experience.map((role) => (
            <View style={s.entry} key={role.company}>
              <View style={s.row} minPresenceAhead={30}>
                <Text style={s.strong}>{role.company}</Text>
                <Text>{range(role.start, role.end)}</Text>
              </View>
              <View style={s.row}>
                <Text style={s.muted}>
                  {role.type === "Internship" ? role.title : `${role.title} (${role.type.toLowerCase()})`}
                </Text>
                <Text style={s.muted}>{role.location}</Text>
              </View>
              <Bullets items={cv.experience[role.company] ?? []} />
            </View>
          ))}
        </Section>

        <Section title="Projects">
          {cv.projects.map((project) => (
            <View style={s.entry} key={project.name}>
              <View style={s.row} minPresenceAhead={20}>
                <Text style={{ flex: 1 }}>
                  <Text style={s.strong}>{project.name}</Text>
                  <Text style={s.muted}> | {project.stack}</Text>
                </Text>
                {project.period && <Text>{project.period}</Text>}
              </View>
              <Bullets items={project.bullets} />
            </View>
          ))}
        </Section>

        <Section title="Technical skills">
          {cv.skills.map((skill) => (
            <Text style={s.skill} key={skill.label}>
              <Text style={s.strong}>{skill.label}: </Text>
              {skill.items}
            </Text>
          ))}
        </Section>

        <Section title="Certifications and achievements">
          <Bullets items={achievements} />
        </Section>
      </Page>
    </Document>
  );
}
