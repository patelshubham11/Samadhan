import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const DataExportPanel = () => {
  const [exportFormat, setExportFormat] = useState('pdf');
  const [dateRange, setDateRange] = useState('month');
  const [selectedData, setSelectedData] = useState(['mood', 'wellness']);
  const [isExporting, setIsExporting] = useState(false);

  const formatOptions = [
    { value: 'pdf', label: 'PDF Report' },
    { value: 'csv', label: 'CSV Data' },
    { value: 'json', label: 'JSON Export' }
  ];

  const dateRangeOptions = [
    { value: 'week', label: 'Last 7 Days' },
    { value: 'month', label: 'Last 30 Days' },
    { value: '3months', label: 'Last 3 Months' },
    { value: 'all', label: 'All Time' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const dataTypeOptions = [
    { id: 'mood', label: 'Mood Tracking', description: 'Daily mood scores and patterns' },
    { id: 'wellness', label: 'Wellness Activities', description: 'Exercise, meditation, and tool usage' },
    { id: 'stress', label: 'Stress Detection', description: 'Stress alerts and response data' },
    { id: 'achievements', label: 'Achievements', description: 'Badges, streaks, and milestones' },
    { id: 'community', label: 'Community Activity', description: 'Forum posts and peer interactions' },
    { id: 'insights', label: 'AI Insights', description: 'Generated recommendations and patterns' }
  ];

  const handleDataTypeToggle = (dataType) => {
    setSelectedData(prev => 
      prev?.includes(dataType) 
        ? prev?.filter(type => type !== dataType)
        : [...prev, dataType]
    );
  };

  const handleExport = async () => {
    setIsExporting(true);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock download trigger
    const filename = `mindcare-analytics-${dateRange}-${Date.now()}.${exportFormat}`;
    console.log(`Exporting ${filename} with data types:`, selectedData);
    
    setIsExporting(false);
  };

  const getDataSizeEstimate = () => {
    const baseSize = selectedData?.length * 50; // KB per data type
    const multiplier = {
      'week': 1,
      'month': 4,
      '3months': 12,
      'all': 24
    };
    return Math.round(baseSize * (multiplier?.[dateRange] || 1));
  };

  const exportHistory = [
    {
      id: 1,
      filename: 'mindcare-analytics-month-2025-09-25.pdf',
      date: '2025-09-25',
      size: '2.4 MB',
      format: 'PDF',
      status: 'completed'
    },
    {
      id: 2,
      filename: 'wellness-data-week-2025-09-20.csv',
      date: '2025-09-20',
      size: '156 KB',
      format: 'CSV',
      status: 'completed'
    },
    {
      id: 3,
      filename: 'mood-tracking-3months-2025-09-15.json',
      date: '2025-09-15',
      size: '892 KB',
      format: 'JSON',
      status: 'completed'
    }
  ];

  return (
    <div className="bg-card rounded-xl border border-border p-6 elevation-1">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Data Export</h3>
          <p className="text-sm text-muted-foreground">Download your wellness data for personal records or sharing</p>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={16} className="text-success" />
          <span className="text-xs text-muted-foreground">HIPAA Compliant</span>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Export Configuration */}
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground flex items-center">
            <Icon name="Settings" size={16} className="mr-2 text-primary" />
            Export Configuration
          </h4>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Export Format</label>
              <Select
                options={formatOptions}
                value={exportFormat}
                onChange={setExportFormat}
                placeholder="Select format"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Date Range</label>
              <Select
                options={dateRangeOptions}
                value={dateRange}
                onChange={setDateRange}
                placeholder="Select date range"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-3 block">Data Types to Include</label>
              <div className="space-y-2">
                {dataTypeOptions?.map((dataType) => (
                  <div
                    key={dataType?.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                      selectedData?.includes(dataType?.id)
                        ? 'border-primary bg-primary/5' :'border-border bg-muted/30 hover:border-primary/50'
                    }`}
                    onClick={() => handleDataTypeToggle(dataType?.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center ${
                            selectedData?.includes(dataType?.id)
                              ? 'border-primary bg-primary' :'border-muted-foreground'
                          }`}>
                            {selectedData?.includes(dataType?.id) && (
                              <Icon name="Check" size={12} color="white" />
                            )}
                          </div>
                          <span className="text-sm font-medium text-foreground">{dataType?.label}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 ml-6">{dataType?.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Export Summary */}
          <div className="p-4 bg-muted/30 rounded-lg">
            <h5 className="font-medium text-foreground mb-2">Export Summary</h5>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Format:</span>
                <span className="text-foreground font-medium">{exportFormat?.toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date Range:</span>
                <span className="text-foreground font-medium">{dateRangeOptions?.find(opt => opt?.value === dateRange)?.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Data Types:</span>
                <span className="text-foreground font-medium">{selectedData?.length} selected</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estimated Size:</span>
                <span className="text-foreground font-medium">{getDataSizeEstimate()} KB</span>
              </div>
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleExport}
            loading={isExporting}
            disabled={selectedData?.length === 0}
            iconName="Download"
            iconPosition="left"
          >
            {isExporting ? 'Generating Export...' : 'Export Data'}
          </Button>
        </div>

        {/* Export History */}
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground flex items-center">
            <Icon name="History" size={16} className="mr-2 text-secondary" />
            Recent Exports
          </h4>

          <div className="space-y-3">
            {exportHistory?.map((export_item) => (
              <div key={export_item?.id} className="p-3 bg-muted/30 rounded-lg floating-interaction">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name="FileText" size={16} className="text-primary" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground truncate max-w-48">
                        {export_item?.filename}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(export_item.date)?.toLocaleDateString()} • {export_item?.size}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      export_item?.format === 'PDF' ? 'bg-error/10 text-error' :
                      export_item?.format === 'CSV'? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                    }`}>
                      {export_item?.format}
                    </span>
                    <Button variant="ghost" size="xs" iconName="Download" iconSize={14} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Privacy Notice */}
          <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
            <div className="flex items-start space-x-2">
              <Icon name="Shield" size={16} className="text-success mt-0.5" />
              <div>
                <h5 className="font-medium text-success mb-1">Privacy & Security</h5>
                <p className="text-xs text-muted-foreground">
                  All exports are encrypted and contain only your personal data. Files are automatically deleted from our servers after 7 days.
                </p>
              </div>
            </div>
          </div>

          {/* Sharing Options */}
          <div className="space-y-3">
            <h5 className="font-medium text-foreground">Quick Share Options</h5>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" iconName="Mail" iconPosition="left">
                Email Report
              </Button>
              <Button variant="outline" size="sm" iconName="Users" iconPosition="left">
                Share with Counselor
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataExportPanel;