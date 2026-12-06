import { GameCreditsChapter } from '@/components/chapters/GameCreditsChapter';
import { PatronageChapter } from '@/components/chapters/PatronageChapter';
import { ProfileChapter } from '@/components/chapters/ProfileChapter';
import { SoFaChapter } from '@/components/chapters/SoFaChapter';
import { ChapterNavigation } from '@/components/navigation/ChapterNavigation';
import { SiteFooter } from '@/components/navigation/SiteFooter';
import {
  chapterNavItems,
  footerContent,
  gameCreditsChapter,
  patronageChapter,
  profileChapter,
  siteMetadata,
  sofaChapter,
} from '@/content';

export default function ShowcasePage() {
  return (
    <>
      <ChapterNavigation items={chapterNavItems} ariaLabel={siteMetadata.navigationAriaLabel} />
      <main>
        <ProfileChapter content={profileChapter} />
        <SoFaChapter content={sofaChapter} />
        <GameCreditsChapter content={gameCreditsChapter} />
        <PatronageChapter content={patronageChapter} />
      </main>
      <SiteFooter footer={footerContent} />
    </>
  );
}
