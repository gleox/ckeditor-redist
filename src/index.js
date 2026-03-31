import {
    ClassicEditor as BaseEditor,
    AccessibilityHelp,
    Alignment,
    Autoformat,
    AutoImage,
    AutoLink,
    Autosave,
    BlockQuote,
    Bold,
    Code,
    CodeBlock,
    Essentials,
    FindAndReplace,
    FontBackgroundColor,
    FontColor,
    FontFamily,
    FontSize,
    GeneralHtmlSupport,
    Heading,
    Highlight,
    HorizontalLine,
    HtmlComment,
    HtmlEmbed,
    ImageBlock,
    ImageCaption,
    ImageInline,
    ImageInsert,
    ImageInsertViaUrl,
    ImageResize,
    ImageStyle,
    ImageTextAlternative,
    ImageToolbar,
    ImageUpload,
    Indent,
    IndentBlock,
    Italic,
    Link,
    LinkImage,
    List,
    ListProperties,
    MediaEmbed,
    PageBreak,
    Paragraph,
    PasteFromOffice,
    RemoveFormat,
    SelectAll,
    ShowBlocks,
    SimpleUploadAdapter,
    SourceEditing,
    SpecialCharacters,
    SpecialCharactersArrows,
    SpecialCharactersCurrency,
    SpecialCharactersEssentials,
    SpecialCharactersLatin,
    SpecialCharactersMathematical,
    SpecialCharactersText,
    Strikethrough,
    Style,
    Subscript,
    Superscript,
    Table,
    TableCaption,
    TableCellProperties,
    TableColumnResize,
    TableProperties,
    TableToolbar,
    TextTransformation,
    TodoList,
    Underline,
    Undo
} from 'ckeditor5';

class ClassicEditor extends BaseEditor {}

ClassicEditor.version = CKEDITOR_VERSION;

// Enable all of these to be accessible from the ClassicEditor object
ClassicEditor.AccessibilityHelp = AccessibilityHelp;
ClassicEditor.Alignment = Alignment;
ClassicEditor.Autoformat = Autoformat;
ClassicEditor.AutoImage = AutoImage;
ClassicEditor.AutoLink = AutoLink;
ClassicEditor.Autosave = Autosave;
ClassicEditor.BlockQuote = BlockQuote;
ClassicEditor.Bold = Bold;
ClassicEditor.Code = Code;
ClassicEditor.CodeBlock = CodeBlock;
ClassicEditor.Essentials = Essentials;
ClassicEditor.FindAndReplace = FindAndReplace;
ClassicEditor.FontBackgroundColor = FontBackgroundColor;
ClassicEditor.FontColor = FontColor;
ClassicEditor.FontFamily = FontFamily;
ClassicEditor.FontSize = FontSize;
ClassicEditor.GeneralHtmlSupport = GeneralHtmlSupport;
ClassicEditor.Heading = Heading;
ClassicEditor.Highlight = Highlight;
ClassicEditor.HorizontalLine = HorizontalLine;
ClassicEditor.HtmlComment = HtmlComment;
ClassicEditor.HtmlEmbed = HtmlEmbed;
ClassicEditor.ImageBlock = ImageBlock;
ClassicEditor.ImageCaption = ImageCaption;
ClassicEditor.ImageInline = ImageInline;
ClassicEditor.ImageInsert = ImageInsert;
ClassicEditor.ImageInsertViaUrl = ImageInsertViaUrl;
ClassicEditor.ImageResize = ImageResize;
ClassicEditor.ImageStyle = ImageStyle;
ClassicEditor.ImageTextAlternative = ImageTextAlternative;
ClassicEditor.ImageToolbar = ImageToolbar;
ClassicEditor.ImageUpload = ImageUpload;
ClassicEditor.Indent = Indent;
ClassicEditor.IndentBlock = IndentBlock;
ClassicEditor.Italic = Italic;
ClassicEditor.Link = Link;
ClassicEditor.LinkImage = LinkImage;
ClassicEditor.List = List;
ClassicEditor.ListProperties = ListProperties;
ClassicEditor.MediaEmbed = MediaEmbed;
ClassicEditor.PageBreak = PageBreak;
ClassicEditor.Paragraph = Paragraph;
ClassicEditor.PasteFromOffice = PasteFromOffice;
ClassicEditor.RemoveFormat = RemoveFormat;
ClassicEditor.SelectAll = SelectAll;
ClassicEditor.ShowBlocks = ShowBlocks;
ClassicEditor.SimpleUploadAdapter = SimpleUploadAdapter;
ClassicEditor.SourceEditing = SourceEditing;
ClassicEditor.SpecialCharacters = SpecialCharacters;
ClassicEditor.SpecialCharactersArrows = SpecialCharactersArrows;
ClassicEditor.SpecialCharactersCurrency = SpecialCharactersCurrency;
ClassicEditor.SpecialCharactersEssentials = SpecialCharactersEssentials;
ClassicEditor.SpecialCharactersLatin = SpecialCharactersLatin;
ClassicEditor.SpecialCharactersMathematical = SpecialCharactersMathematical;
ClassicEditor.SpecialCharactersText = SpecialCharactersText;
ClassicEditor.Strikethrough = Strikethrough;
ClassicEditor.Style = Style;
ClassicEditor.Subscript = Subscript;
ClassicEditor.Superscript = Superscript;
ClassicEditor.Table = Table;
ClassicEditor.TableCaption = TableCaption;
ClassicEditor.TableCellProperties = TableCellProperties;
ClassicEditor.TableColumnResize = TableColumnResize;
ClassicEditor.TableProperties = TableProperties;
ClassicEditor.TableToolbar = TableToolbar;
ClassicEditor.TextTransformation = TextTransformation;
ClassicEditor.TodoList = TodoList;
ClassicEditor.Underline = Underline;
ClassicEditor.Undo = Undo;

function allowNestedTables ( editor ) {
    editor.model.schema.on('checkChild', (evt, args) => {
        const context = args[0];
        const childDefinition = args[1];
        if (context.endsWith('tableCell') && childDefinition && childDefinition.name == 'table') {
            // Prevent next listeners from being called.
            evt.stop();
            // Set the checkChild()'s return value.
            evt.return = true;
        }
    }, {
        priority: 'highest'
    });
}

ClassicEditor.defaultConfig = {
    extraPlugins: [allowNestedTables],
};

window.ClassicEditor = ClassicEditor;

import 'ckeditor5/ckeditor5.css';
