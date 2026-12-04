import { IReport } from '@/types/common/report';

type ShareableReport = Pick<IReport, 'id' | 'reportTitle' | 'reportDescription'>;

export const shareReport = async (
    report: ShareableReport,
    sharePrompt: string,
    copiedMessage: string
) => {
    const shareUrl = `${window.location.origin}/reports/${report.id}`;
    const shareText = [report.reportDescription, sharePrompt]
        .map((text) => text.trim())
        .filter(Boolean)
        .join('\n\n');

    try {
        if (navigator.share) {
            await navigator.share({
                title: report.reportTitle,
                text: shareText,
                url: shareUrl,
            });
        } else {
            await navigator.clipboard.writeText(
                [report.reportTitle, shareText, shareUrl].filter(Boolean).join('\n\n')
            );
            window.alert(copiedMessage);
        }
    } catch (error) {
        console.error('Error sharing:', error);
    }
};
