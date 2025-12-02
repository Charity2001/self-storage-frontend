# How to Convert Wireframe to PDF

## Option 1: Using Online Tools (Easiest)

1. Open the wireframe file: `/home/charity/self-storage-wireframe.md`
2. Copy all the content
3. Go to one of these websites:
   - [Markdown to PDF](https://www.markdowntopdf.com/)
   - [Dillinger](https://dillinger.io/) - Export as PDF
   - [StackEdit](https://stackedit.io/) - Export as PDF
4. Paste the content
5. Export/Download as PDF
6. Save as `self-storage-wireframe.pdf`

## Option 2: Using Browser Print (Simple)

1. Open the wireframe file in a text editor
2. Copy all content
3. Open [Dillinger.io](https://dillinger.io/)
4. Paste the content (it will render as markdown)
5. Press `Ctrl+P` (or `Cmd+P` on Mac)
6. Choose "Save as PDF"
7. Save the file

## Option 3: Using Pandoc (If Installed)

```bash
cd /home/charity
pandoc self-storage-wireframe.md -o self-storage-wireframe.pdf
```

If pandoc is not installed:
```bash
sudo apt-get install pandoc texlive-latex-base
```

## Option 4: Using LibreOffice (If Installed)

1. Open LibreOffice Writer
2. Open the `.md` file
3. File → Export as PDF

## Option 5: Manual Method

1. Open the markdown file
2. Copy all content
3. Paste into Google Docs or Microsoft Word
4. Format as needed
5. Export as PDF

## Recommended: Use Dillinger.io

This is the easiest method:
1. Go to https://dillinger.io/
2. Open `/home/charity/self-storage-wireframe.md` in a text editor
3. Copy all content
4. Paste into Dillinger
5. Click the menu (three lines) → Export as → PDF
6. Download and save

---

**Once you have the PDF, share it with your team!**

