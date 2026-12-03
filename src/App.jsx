import "./App.css";
import { useEffect, useMemo, useState } from "react";
import { ConfigProvider, Layout, Tabs, Tag, Image, Typography, Card, Row, Col, theme, Button, Space, Input, Empty, FloatButton } from "antd";
import {
    TrophyOutlined,
    CodeOutlined,
    UserOutlined,
    HeartOutlined,
    HistoryOutlined,
    ReadOutlined,
    LaptopOutlined,
    LinkOutlined,
    LinkedinFilled,
    GithubOutlined,
    MoonOutlined,
    SunOutlined,
    FilePdfOutlined,
    SafetyCertificateOutlined,
    ClusterOutlined,
    FileTextOutlined,
} from "@ant-design/icons";
import me from "./assets/images/dark_mode_me.jpeg";
import ProjectCard from "./components/ProjectCard";
import { projectImages, projectInfoMap } from "./project_images";

const { Title, Paragraph, Text } = Typography;
const THEME_STORAGE_KEY = "portfolio-theme";
const RESUME_PDF_URL = "https://example.com/resume.pdf";
const EXPERIENCE = [
    {
        type: "work",
        period: "Jan 2025 – Present",
        title: "Software Engineer",
        org: "Kentik Technologies, Inc.",
        orgUrl: "https://www.kentik.com/",
        description: "[Add your current role description here.]",
        tags: [],
    },
    {
        type: "education",
        period: "Aug 2023 – Dec 2024",
        title: "Master of Engineering – Computer Science",
        org: "Virginia Tech",
        description: "Focus: Software Development & Applications. Accelerated B.S./MEng program.",
        tags: ["Software Engineering", "Distributed Systems", "Cloud"],
    },
    {
        type: "work",
        period: "May 2023 – Aug 2023",
        title: "Software Engineering Intern",
        org: "Kentik Technologies, Inc.",
        orgUrl: "https://www.kentik.com/",
        description: "[Add internship details here.]",
        tags: [],
    },
    {
        type: "education",
        period: "Aug 2019 – May 2023",
        title: "Bachelor of Science – Computer Science",
        org: "Virginia Tech",
        description: "Major: Data-Centric Computing. Minor: Human-Computer Interaction (HCI).",
        tags: ["Data-Centric Computing", "HCI", "Web Development"],
    },
];
const ARTICLES = [
    {
        title: "Becoming Less: My Evolution as a Writing Center Coach",
        publication: "Connecting Writers Across Borders (WLNConnect)",
        date: "May 25th, 2021",
        url: "https://wlnconnect.org/2021/05/25/becoming-less-my-evolution-as-a-writing-center-coach/",
        summary: "[Short summary of the article.]",
    },
];

const CERTIFICATIONS = [
    {
        key: "aws-saa",
        title: "AWS Solutions Architect - Associate",
        issuer: "Amazon Web Services (via Credly)",
        credentialId: "761b9c2a-a324-48e0-997a-3337d8dde40b",
        issued: "Issued via Credly",
        verifyUrl: "https://www.credly.com/badges/761b9c2a-a324-48e0-997a-3337d8dde40b/public_url",
        tags: ["AWS", "Cloud Architecture", "Solutions Design"],
        icon: <SafetyCertificateOutlined />,
    },
    {
        key: "cka",
        title: "Certified Kubernetes Application Developer (CKA)",
        issuer: "CNCF (via Credly)",
        credentialId: "f4c2a3f9-89d7-444f-8c35-645039d25b8a",
        issued: "Issued via Credly",
        verifyUrl: "https://www.credly.com/badges/f4c2a3f9-89d7-444f-8c35-645039d25b8a/public_url",
        tags: ["Kubernetes", "Containers", "Cloud Native"],
        icon: <ClusterOutlined />,
    },
];

function App() {
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme) {
            setIsDarkMode(savedTheme === "dark");
            return;
        }

        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        setIsDarkMode(prefersDark);
    }, []);

    const toggleTheme = () => {
        setIsDarkMode((previous) => {
            const next = !previous;
            window.localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
            return next;
        });
    };

    return (
        <ConfigProvider
            theme={{
                algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
                token: {
                    borderRadius: 14,
                },
                components: {
                    Card: {
                        borderRadiusLG: 18,
                    },
                },
            }}
        >
            <PortfolioContent isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />
        </ConfigProvider>
    );
}

function PortfolioContent({ isDarkMode, onToggleTheme }) {
    const { token } = theme.useToken();
    const [projectQuery, setProjectQuery] = useState("");

    const filteredProjectImages = useMemo(() => {
        const query = projectQuery.trim().toLowerCase();
        if (!query) {
            return projectImages;
        }

        return projectImages.filter((img) => {
            const project = projectInfoMap[img] ?? {};
            const title = (project.title ?? "").toLowerCase();
            const tags = Array.isArray(project.tags) ? project.tags.join(" ").toLowerCase() : "";
            return title.includes(query) || tags.includes(query);
        });
    }, [projectQuery]);

    const projectGridCards = filteredProjectImages.map((img, idx) => (
        <Col key={`grid-${idx}`} xs={24} sm={12} md={8} lg={6} style={{ display: "flex" }}>
            <ProjectCard img={img} project={projectInfoMap[img]} />
        </Col>
    ));

    return (
        <Layout
            style={{
                minHeight: "100vh",
                background: `linear-gradient(180deg, ${token.colorBgLayout} 0%, ${token.colorBgContainer} 100%)`,
            }}
        >
            <Layout.Header
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    position: "sticky",
                    top: 0,
                    zIndex: 10,
                    boxShadow: token.boxShadowTertiary,
                    borderBottom: `1px solid ${token.colorBorderSecondary}`,
                }}
            >
                <Title level={3} style={{ color: token.colorPrimary, margin: 0 }}>
                    Hi, I&apos;m Aditi!
                </Title>
                <Space
                    size={8}
                    style={{
                        position: "absolute",
                        right: 16,
                    }}
                >
                    <Button
                        type="text"
                        onClick={onToggleTheme}
                        aria-label="Toggle dark mode"
                        icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
                        style={{ color: token.colorPrimary }}
                    >
                        {isDarkMode ? "Light" : "Dark"}
                    </Button>
                </Space>
            </Layout.Header>

            <Layout.Content
                style={{
                    padding: "32px 24px",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                <div
                    aria-hidden
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: `radial-gradient(circle at 15% 20%, ${token.colorPrimaryBg} 0%, transparent 45%), radial-gradient(circle at 85% 80%, ${token.colorInfoBg} 0%, transparent 48%)`,
                        pointerEvents: "none",
                    }}
                />
                <Card
                    style={{
                        maxWidth: 1080,
                        margin: "0 auto",
                        borderRadius: token.borderRadiusLG,
                        boxShadow: token.boxShadowSecondary,
                        border: `1px solid ${token.colorBorderSecondary}`,
                        background: token.colorBgElevated,
                        position: "relative",
                        zIndex: 1,
                    }}
                    bodyStyle={{ padding: 24 }}
                >
                    <div style={{ textAlign: "center", marginBottom: 24 }}>
                        <Image
                            src={me}
                            style={{
                                borderRadius: "50%",
                                width: 176,
                                height: 176,
                                objectFit: "cover",
                                marginBottom: 16,
                            }}
                            preview={false}
                            alt="Aditi profile"
                        />
                        <Title level={4} style={{ marginBottom: 8 }}>
                            Software Engineer • Cloud & Data Enthusiast
                        </Title>
                        <Text type="secondary">Computer Science @ Virginia Tech</Text>
                        <div style={{ marginTop: 12 }}>
                            <Space size={8}>
                                <Button
                                    shape="circle"
                                    icon={<LinkedinFilled />}
                                    href="https://www.linkedin.com/in/aditi-diwan/"
                                    target="_blank"
                                    rel="noreferrer"
                                    type="text"
                                    style={{ color: token.colorTextSecondary, fontSize: 20 }}
                                />
                                <Button
                                    shape="circle"
                                    icon={<GithubOutlined />}
                                    href="https://github.com/aditi977"
                                    target="_blank"
                                    rel="noreferrer"
                                    type="text"
                                    style={{ color: token.colorTextSecondary, fontSize: 20 }}
                                />
                            </Space>
                        </div>
                    </div>

                    <div style={{ maxWidth: 720, margin: "0 auto 24px" }}>
                        <Paragraph style={{ marginBottom: 10 }}>
                            I hold an Accelerated B.S./MEng in Computer Science from Virginia Tech, where I specialized in
                            Data-Centric Computing and Software Development &amp; Applications. I started self-teaching
                            web development in 2020 — building projects across <Tag>HTML/CSS</Tag>, <Tag>JavaScript</Tag>,
                            <Tag>React</Tag>, <Tag>VueJS</Tag>, and <Tag>MySQL</Tag> — and have since expanded into
                            cloud infrastructure and DevOps.
                        </Paragraph>
                        <Paragraph style={{ marginBottom: 12 }}>
                            I hold an <Tag>AWS Solutions Architect – Associate</Tag> certification and a{" "}
                            <Tag>Certified Kubernetes Application Developer (CKA)</Tag> credential, with hands-on experience
                            in distributed systems design, containerized workloads, and serverless architectures.
                            I&apos;m actively exploring Machine Learning and Data Analytics to round out a full-stack
                            cloud-native skill set.
                        </Paragraph>
                        <Space size={[6, 6]} wrap>
                            <Tag>Full-stack Development</Tag>
                            <Tag>AI</Tag>
                            <Tag>Machine Learning</Tag>
                            <Tag>AWS</Tag>
                            <Tag>Kubernetes</Tag>
                            <Tag>System Design</Tag>
                            <Tag>Cloud Infrastructure</Tag>
                            <Tag>VueJS</Tag>
                        </Space>
                    </div>

                    <Tabs
                        centered
                        defaultActiveKey="1"
                        items={[
                            {
                                key: "1",
                                label: (
                                    <span>
                                        <TrophyOutlined /> Certifications
                                    </span>
                                ),
                                children: (
                                    <div style={{ maxWidth: 820, margin: "16px auto" }}>
                                        <Space direction="vertical" size={12} style={{ width: "100%" }}>
                                            {CERTIFICATIONS.map((certification) => (
                                                <Card
                                                    key={certification.key}
                                                    size="small"
                                                    style={{ border: `1px solid ${token.colorBorderSecondary}` }}
                                                >
                                                    <Space direction="vertical" size={8} style={{ width: "100%" }}>
                                                        <Space wrap align="center">
                                                            <Text style={{ fontSize: 18, lineHeight: 1 }}>{certification.icon}</Text>
                                                            <Text strong>{certification.title}</Text>
                                                        </Space>
                                                        <Text type="secondary">Issuer: {certification.issuer}</Text>
                                                        <Text type="secondary">Credential ID: {certification.credentialId}</Text>
                                                        <Text type="secondary">{certification.issued}</Text>
                                                        <Space wrap>
                                                            {certification.tags.map((tag) => (
                                                                <Tag key={`${certification.key}-${tag}`}>{tag}</Tag>
                                                            ))}
                                                        </Space>
                                                        <Button
                                                            type="primary"
                                                            ghost
                                                            icon={certification.icon}
                                                            href={certification.verifyUrl}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                        >
                                                            Verify Certificate
                                                        </Button>
                                                    </Space>
                                                </Card>
                                            ))}
                                        </Space>
                                    </div>
                                ),
                            },
                            {
                                key: "exp",
                                label: (
                                    <span>
                                        <HistoryOutlined /> Experience
                                    </span>
                                ),
                                children: (
                                    <div style={{ maxWidth: 640, margin: "16px auto" }}>
                                        {EXPERIENCE.map((item, idx) => (
                                            <div key={idx} style={{ display: "flex", gap: 16, marginBottom: idx < EXPERIENCE.length - 1 ? 0 : 0 }}>
                                                {/* left column: dot + line */}
                                                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 36, flexShrink: 0 }}>
                                                    <div
                                                        style={{
                                                            width: 36,
                                                            height: 36,
                                                            borderRadius: "50%",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            background: item.type === "education" ? token.colorPrimaryBg : token.colorSuccessBg,
                                                            border: `2px solid ${item.type === "education" ? token.colorPrimary : token.colorSuccess}`,
                                                            flexShrink: 0,
                                                            zIndex: 1,
                                                        }}
                                                    >
                                                        {item.type === "education"
                                                            ? <ReadOutlined style={{ color: token.colorPrimary }} />
                                                            : <LaptopOutlined style={{ color: token.colorSuccess }} />
                                                        }
                                                    </div>
                                                    {idx < EXPERIENCE.length - 1 && (
                                                        <div style={{ flex: 1, width: 2, background: token.colorBorder, minHeight: 24 }} />
                                                    )}
                                                </div>
                                                {/* right column: content */}
                                                <div style={{ paddingBottom: 24, flex: 1 }}>
                                                    <Text type="secondary" style={{ fontSize: 11 }}>{item.period}</Text>
                                                    <div>
                                                        <Text strong style={{ fontSize: 14 }}>{item.title}</Text>
                                                    </div>
                                                    {item.orgUrl ? (
                                                        <a href={item.orgUrl} target="_blank" rel="noreferrer" style={{ fontSize: 13, color: token.colorPrimary }}>
                                                            {item.org} <LinkOutlined style={{ fontSize: 11 }} />
                                                        </a>
                                                    ) : (
                                                        <Text type="secondary" style={{ fontSize: 13 }}>{item.org}</Text>
                                                    )}
                                                    <Paragraph style={{ marginBottom: item.tags.length ? 6 : 0, marginTop: 4, fontSize: 13 }}>
                                                        {item.description}
                                                    </Paragraph>
                                                    {item.tags.length > 0 && (
                                                        <Space size={[4, 4]} wrap>
                                                            {item.tags.map((t) => <Tag key={t} style={{ fontSize: 11 }}>{t}</Tag>)}
                                                        </Space>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ),
                            },
                            {
                                key: "2",
                                label: (
                                    <span>
                                        <CodeOutlined /> Projects
                                    </span>
                                ),
                                children: (
                                    <div style={{ maxWidth: 820, margin: "0 auto" }}>
                                        <Input.Search
                                            allowClear
                                            placeholder="Search projects by title or tags"
                                            value={projectQuery}
                                            onChange={(event) => setProjectQuery(event.target.value)}
                                            style={{ marginBottom: 16 }}
                                        />
                                        {projectGridCards.length > 0 ? (
                                            <Row gutter={[16, 16]} justify="center">
                                                {projectGridCards}
                                            </Row>
                                        ) : (
                                            <Empty description="No projects match your search" />
                                        )}
                                    </div>
                                ),
                            },
                            {
                                key: "writing",
                                label: (
                                    <span>
                                        <FileTextOutlined /> My Writing
                                    </span>
                                ),
                                children: (
                                    <div style={{ maxWidth: 720, margin: "16px auto" }}>
                                        <Space direction="vertical" size={12} style={{ width: "100%" }}>
                                            {ARTICLES.map((article, idx) => (
                                                <Card key={idx} size="small" style={{ border: `1px solid ${token.colorBorderSecondary}` }}>
                                                    <Space direction="vertical" size={4} style={{ width: "100%" }}>
                                                        <Space style={{ width: "100%", justifyContent: "space-between" }} wrap>
                                                            <Typography.Text strong>{article.title}</Typography.Text>
                                                            <Typography.Text type="secondary" style={{ fontSize: 12 }}>{article.date}</Typography.Text>
                                                        </Space>
                                                        <Typography.Text type="secondary" style={{ fontSize: 12 }}>{article.publication}</Typography.Text>
                                                        <Paragraph style={{ marginBottom: article.url ? 6 : 0, marginTop: 4 }}>{article.summary}</Paragraph>
                                                        {article.url && (
                                                            <Button size="small" icon={<LinkOutlined />} href={article.url} target="_blank" rel="noreferrer">
                                                                Read article
                                                            </Button>
                                                        )}
                                                    </Space>
                                                </Card>
                                            ))}
                                        </Space>
                                    </div>
                                ),
                            },
                            {
                                key: "4",
                                label: (
                                    <span>
                                        <HeartOutlined /> Other Interests
                                    </span>
                                ),
                                children: (
                                    <div style={{ maxWidth: 820, margin: "16px auto" }}>
                                        <Paragraph style={{ textAlign: "center" }} type="secondary">
                                            A few fun facts from my original portfolio:
                                        </Paragraph>
                                        <ul style={{ margin: 0, paddingLeft: 20 }}>
                                            <li>
                                                <Text>I&apos;m multilingual: Hindi and English, with limited working proficiency in Spanish.</Text>
                                            </li>
                                            <li>
                                                <Text>I&apos;ve lived on three different continents.</Text>
                                            </li>
                                            <li>
                                                <Text>
                                                    I&apos;m a dancer and previously performed with Bhangra at Virginia Tech;
                                                    I currently attend hip hop workshops.
                                                </Text>
                                            </li>
                                            <li>
                                                <Text>
                                                    I enjoy origami, especially modular designs (kusudamas), tessellations,
                                                    and rose folds.
                                                </Text>
                                            </li>
                                        </ul>
                                    </div>
                                ),
                            },
                        ]}
                    />
                </Card>

                <FloatButton
                    icon={<FilePdfOutlined />}
                    type="primary"
                    tooltip={<span>Resume (PDF)</span>}
                    href={RESUME_PDF_URL}
                    target="_blank"
                    style={{
                        right: 28,
                        bottom: 28,
                        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.22)",
                    }}
                />
            </Layout.Content>
        </Layout>
    );
}

export default App;
