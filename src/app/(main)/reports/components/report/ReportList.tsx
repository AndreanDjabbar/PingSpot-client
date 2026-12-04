import React from 'react';
import ReportCard from './ReportCard';
import { useReportsStore } from '@/stores/report.store';

interface ReportListProps {
    onLike: (reportId: number) => void;
    onDislike: (reportId: number) => void;
    onRemove: (reportId: number) => void;
    onSave: (reportId: number, save: boolean) => void;
    onComment: (reportId: number) => void;
    onShare: (reportId: number, reportTitle: string, reportDescription: string) => void;
    onStatusVote: (reportId: number, voteType: 'RESOLVED' | 'NOT_RESOLVED' | 'NEUTRAL') => void;
}

const ReportList: React.FC<ReportListProps> = ({
    onLike,
    onDislike,
    onSave,
    onComment,
    onShare,
    onRemove,
    onStatusVote,
}) => { 
    const filteredReports = useReportsStore((s) => s.filteredReports);

    return (
        <div className="space-y-4">
            {filteredReports.map(report => (
                <ReportCard
                    key={report.id}
                    onRemove={onRemove}
                    reportID={report.id}
                    onLike={onLike}
                    onDislike={onDislike}
                    onSave={onSave}
                    onComment={onComment}
                    onShare={onShare}
                    onStatusVote={onStatusVote}
                />
            ))}
        </div>
    );
};

export default ReportList;