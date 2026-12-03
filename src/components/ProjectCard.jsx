import { useMemo, useState } from "react";
import { Card, Modal, Typography, Tag, Space, Button, Descriptions, Carousel } from "antd";
import { GithubOutlined, LinkOutlined, LockOutlined, EyeOutlined } from "@ant-design/icons";
import { SiVuedotjs, SiMysql, SiHtml5, SiCss, SiJquery, SiMongodb, SiExpress, SiPytorch, SiPython, SiNodedotjs } from "react-icons/si";

const { Paragraph, Text } = Typography;

const ICON_STYLE = { marginRight: 4, verticalAlign: "middle", display: "inline", position: "relative", top: -1 };

const TAG_ICONS = {
    "VueJS": <SiVuedotjs style={ICON_STYLE} />,
    "MySQL": <SiMysql style={ICON_STYLE} />,
    "HTML": <SiHtml5 style={ICON_STYLE} />,
    "CSS": <SiCss style={ICON_STYLE} />,
    "jQuery": <SiJquery style={ICON_STYLE} />,
    "MongoDB": <SiMongodb style={ICON_STYLE} />,
    "ExpressJS": <SiExpress style={ICON_STYLE} />,
    "GANs": <SiPytorch style={ICON_STYLE} />,
    "Machine Learning": <SiPython style={ICON_STYLE} />,
    "pix2pix": <SiPytorch style={ICON_STYLE} />,
    "Node.js": <SiNodedotjs style={ICON_STYLE} />,
};

function ProjectCard({ img, project }) {
    const [isOpen, setIsOpen] = useState(false);

    const tags = useMemo(() => project?.tags ?? [], [project]);
    const images = useMemo(() => {
        const fromProject = project?.images ?? [];
        if (fromProject.length > 0) {
            return fromProject;
        }
        return img ? [img] : [];
    }, [img, project]);

    const previewImages = images.slice(0, 3);
    const previewTags = tags.slice(0, 6);
    const hasMoreTags = tags.length > previewTags.length;

    return (
        <>
            <Card
                hoverable
                onClick={() => setIsOpen(true)}
                style={{ width: "100%", borderRadius: 6, height: "100%" }}
                styles={{ body: { padding: "10px 12px" } }}
                cover={
                    <div style={{ position: "relative", overflow: "hidden", background: "#f0f2f5", borderRadius: "6px 6px 0 0", aspectRatio: "4/3" }}>
                        {previewImages.length <= 1 ? (
                            <img
                                src={previewImages[0]}
                                alt={project?.title ?? "Project"}
                                style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
                            />
                        ) : (
                            previewImages.map((imageSrc, index) => (
                                <img
                                    key={`${imageSrc}-${index}`}
                                    src={imageSrc}
                                    alt={`${project?.title ?? "Project"} screenshot ${index + 1}`}
                                    style={{
                                        position: "absolute",
                                        width: "86%",
                                        height: "86%",
                                        objectFit: "cover",
                                        top: 8 + index * 4,
                                        left: 8 + index * 10,
                                        borderRadius: 4,
                                        border: "1px solid rgba(0,0,0,0.08)",
                                        boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
                                    }}
                                />
                            ))
                        )}
                    </div>
                }
            >
                <Typography.Text strong ellipsis={{ tooltip: project?.title }} style={{ display: "block", marginBottom: 6, fontSize: 14 }}>
                    {project?.title ?? "Project"}
                </Typography.Text>
                <div style={{ display: "flex", flexWrap: "nowrap", gap: 6, alignItems: "center", marginTop: 2 }}>
                    {previewTags.map((tag) => (
                        TAG_ICONS[tag]
                            ? <span key={tag} title={tag} style={{ fontSize: 14, lineHeight: 1, color: "#666", flexShrink: 0 }}>{TAG_ICONS[tag]}</span>
                            : <Tag key={tag} style={{ margin: 0, flexShrink: 0, fontSize: 11 }}>{tag}</Tag>
                    ))}
                    {hasMoreTags && <span style={{ fontSize: 11, color: "#999", flexShrink: 0 }}>+{tags.length - previewTags.length}</span>}
                </div>
            </Card>

            <Modal
                open={isOpen}
                onCancel={() => setIsOpen(false)}
                footer={null}
                width={860}
                title={project?.title ?? "Project"}
            >
                <Space direction="vertical" size={16} style={{ width: "100%" }}>
                    {images.length > 1 ? (
                        <Carousel dots>
                            {images.map((imageSrc, index) => (
                                <div key={`${imageSrc}-${index}`}>
                                    <img
                                        src={imageSrc}
                                        alt={`${project?.title ?? "Project"} screenshot ${index + 1}`}
                                        style={{ width: "100%", maxHeight: 360, objectFit: "contain", borderRadius: 4 }}
                                    />
                                </div>
                            ))}
                        </Carousel>
                    ) : (
                        <img
                            src={images[0]}
                            alt={project?.title ?? "Project"}
                            style={{ width: "100%", maxHeight: 360, objectFit: "contain", borderRadius: 4 }}
                        />
                    )}

                    <Paragraph style={{ marginBottom: 0 }}>{project?.description}</Paragraph>

                    {project?.technicalChallenge ? (
                        <Paragraph style={{ marginBottom: 0 }}>
                            <Text strong>Hardest challenge solved: </Text>
                            {project.technicalChallenge}
                        </Paragraph>
                    ) : null}

                    <Space size={[8, 8]} wrap>
                        {tags.map((tag) => (
                            <Tag key={tag}><span style={{ whiteSpace: "nowrap" }}>{TAG_ICONS[tag]}{tag}</span></Tag>
                        ))}
                    </Space>

                    <Descriptions column={1} size="small" bordered>
                        <Descriptions.Item label="Repository">
                            {project?.isPrivateRepo ? "Private" : "Public"}
                        </Descriptions.Item>
                        <Descriptions.Item label="Live Demo">
                            {project?.websiteLink ? "Available" : "Not available"}
                        </Descriptions.Item>
                    </Descriptions>

                    <Space wrap>
                        {project?.githubRepoLink ? (
                            <Button type="default" icon={<GithubOutlined />} href={project.githubRepoLink} target="_blank" rel="noreferrer">
                                GitHub
                            </Button>
                        ) : null}

                        {project?.websiteLink ? (
                            <Button type="primary" icon={<LinkOutlined />} href={project.websiteLink} target="_blank" rel="noreferrer">
                                Live Site
                            </Button>
                        ) : null}

                        {!project?.githubRepoLink && project?.isPrivateRepo ? (
                            <Button icon={<LockOutlined />} disabled>
                                Private repository
                            </Button>
                        ) : null}

                        <Button icon={<EyeOutlined />} onClick={() => setIsOpen(false)}>
                            Close
                        </Button>
                    </Space>
                </Space>
            </Modal>
        </>
    );
}

export default ProjectCard;
