import WordCounterTool from './WordCounterTool';
import CharacterCounterTool from './CharacterCounterTool';
import CaseConverterTool from './CaseConverterTool';
import TextCleanerTool from './TextCleanerTool';
import DuplicateLineRemoverTool from './DuplicateLineRemoverTool';
import JsonFormatterTool from './JsonFormatterTool';
import CsvToJsonTool from './CsvToJsonTool';
import UrlSlugGeneratorTool from './UrlSlugGeneratorTool';
import MetaDescriptionCheckerTool from './MetaDescriptionCheckerTool';
import Base64Tool from './Base64Tool';
import ImageResizerTool from './ImageResizerTool';
import ImageFormatConverterTool from './ImageFormatConverterTool';
import ImageCompressorTool from './ImageCompressorTool';
import QrCodeGeneratorTool from './QrCodeGeneratorTool';
import PercentageCalculatorTool from './PercentageCalculatorTool';
import AgeCalculatorTool from './AgeCalculatorTool';
import StudentMarksCalculatorTool from './StudentMarksCalculatorTool';
import ReadingTimeCalculatorTool from './ReadingTimeCalculatorTool';
import PasswordGeneratorTool from './PasswordGeneratorTool';
import TextDiffCheckerTool from './TextDiffCheckerTool';

const registry: Record<string, React.ComponentType> = {
  'word-counter': WordCounterTool,
  'character-counter': CharacterCounterTool,
  'case-converter': CaseConverterTool,
  'text-cleaner': TextCleanerTool,
  'duplicate-line-remover': DuplicateLineRemoverTool,
  'json-formatter': JsonFormatterTool,
  'csv-to-json': CsvToJsonTool,
  'url-slug-generator': UrlSlugGeneratorTool,
  'meta-description-checker': MetaDescriptionCheckerTool,
  'base64-encoder-decoder': Base64Tool,
  'image-resizer': ImageResizerTool,
  'image-format-converter': ImageFormatConverterTool,
  'image-compressor': ImageCompressorTool,
  'qr-code-generator': QrCodeGeneratorTool,
  'percentage-calculator': PercentageCalculatorTool,
  'age-calculator': AgeCalculatorTool,
  'student-marks-calculator': StudentMarksCalculatorTool,
  'reading-time-calculator': ReadingTimeCalculatorTool,
  'password-generator': PasswordGeneratorTool,
  'text-diff-checker': TextDiffCheckerTool,
};

export default function ToolRenderer({ slug }: { slug: string }) {
  const Component = registry[slug];
  if (!Component) {
    return <p className="alert alert-error">Tool interface not found for "{slug}".</p>;
  }
  return <Component />;
}
