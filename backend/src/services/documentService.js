import { AlignmentType, Document, HeadingLevel, Packer, Paragraph, TextRun } from 'docx';
import fs from 'fs';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// 生成标书文档
export const generateTenderDocument = async (catalog, projectInfo = {}) => {
  const {
    projectName = '投标项目',
    companyName = '公司名称',
    date = new Date().toLocaleDateString('zh-CN')
  } = projectInfo;

  // 创建文档内容
  const sections = [];

  // 封面
  sections.push(
    new Paragraph({
      text: projectName,
      heading: HeadingLevel.TITLE,
      alignment: AlignmentType.CENTER,
      spacing: { before: 400, after: 200 }
    }),
    new Paragraph({
      text: '投 标 文 件',
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 400 },
      children: [
        new TextRun({
          text: '投 标 文 件',
          size: 48,
          bold: true
        })
      ]
    }),
    new Paragraph({
      text: '',
      spacing: { before: 800 }
    }),
    new Paragraph({
      text: `投标单位：${companyName}`,
      alignment: AlignmentType.CENTER,
      spacing: { before: 100, after: 100 }
    }),
    new Paragraph({
      text: `日期：${date}`,
      alignment: AlignmentType.CENTER,
      spacing: { before: 100, after: 400 }
    }),
    new Paragraph({
      text: '',
      pageBreakBefore: true
    })
  );

  // 目录（手动创建）
  sections.push(
    new Paragraph({
      text: '目  录',
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 200 }
    })
  );

  let catalogIndex = 1;
  catalog.forEach(item => {
    if (item.level === 1) {
      sections.push(
        new Paragraph({
          text: `${item.title}`,
          spacing: { before: 100, after: 50 }
        })
      );
      if (item.children) {
        item.children.forEach(child => {
          sections.push(
            new Paragraph({
              text: `  ${child.title}`,
              spacing: { before: 50, after: 50 }
            })
          );
        });
      }
    }
  });

  sections.push(
    new Paragraph({
      text: '',
      pageBreakBefore: true
    })
  );

  // 正文内容
  catalog.forEach(chapter => {
    // 一级标题
    sections.push(
      new Paragraph({
        text: chapter.title,
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 400, after: 200 }
      })
    );

    if (chapter.content) {
      sections.push(
        new Paragraph({
          text: chapter.content,
          spacing: { before: 100, after: 100 }
        })
      );
    }

    // 二级标题和内容
    if (chapter.children && Array.isArray(chapter.children)) {
      chapter.children.forEach(section => {
        sections.push(
          new Paragraph({
            text: section.title,
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 300, after: 150 }
          })
        );

        if (section.content) {
          // 将内容按段落分割
          const paragraphs = section.content.split('\n').filter(p => p.trim());
          paragraphs.forEach(para => {
            sections.push(
              new Paragraph({
                text: para,
                spacing: { before: 100, after: 100 },
                alignment: AlignmentType.JUSTIFIED
              })
            );
          });
        } else {
          sections.push(
            new Paragraph({
              text: '（此处可添加具体内容）',
              spacing: { before: 100, after: 100 },
              italics: true
            })
          );
        }
      });
    }

    // 章节后分页
    sections.push(
      new Paragraph({
        text: '',
        pageBreakBefore: true
      })
    );
  });

  // 创建文档
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: sections
      }
    ]
  });

  // 生成文件
  const filename = `tender-${uuidv4()}.docx`;
  const outputPath = path.join(__dirname, '../../generated', filename);

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outputPath, buffer);

  return filename;
};
