import { useState } from 'react';
import { FiScissors, FiMaximize2, FiMinimize2, FiDroplet, FiRepeat, FiDownload } from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout';
import ImageUpload from '../components/common/ImageUpload';
import BeforeAfterSlider from '../components/common/BeforeAfterSlider';

const tools = [
  { id: 'remove-bg', label: 'Remove BG', icon: FiScissors, cost: 5 },
  { id: 'resize', label: 'Resize', icon: FiMaximize2, cost: 1 },
  { id: 'compress', label: 'Compress', icon: FiMinimize2, cost: 1 },
  { id: 'filter', label: 'Filters', icon: FiDroplet, cost: 1 },
  { id: 'convert', label: 'Convert', icon: FiRepeat, cost: 1 },
];

export default function Editor() {
  const [selectedTool, setSelectedTool] = useState('remove-bg');
  const [uploadedProject, setUploadedProject] = useState(null);

  const activeTool = tools.find((t) => t.id === selectedTool);

  return (
    <DashboardLayout title="AI Image Editor">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Canvas */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => {
              const Icon = tool.icon;
              const active = selectedTool === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setSelectedTool(tool.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? 'bg-primary-purple text-white shadow-md shadow-primary-purple/25'
                      : 'bg-card-background border border-outline-variant text-secondary-text hover:text-main-text'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tool.label}</span>
                  <span className="opacity-75">({tool.cost}c)</span>
                </button>
              );
            })}
          </div>

          <ImageUpload onUploadSuccess={setUploadedProject} />

          {uploadedProject && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-secondary-text mb-2">
                Before / After Comparison Preview
              </h3>
              <BeforeAfterSlider beforeSrc={uploadedProject.originalImage} afterSrc={uploadedProject.originalImage} />
            </div>
          )}
        </div>

        {/* Tool Settings Panel */}
        <div className="lg:col-span-4">
          <div className="p-6 rounded-2xl bg-card-background border border-outline-variant space-y-5 sticky top-24">
            <div>
              <h3 className="text-base font-semibold text-main-text">{activeTool?.label} Settings</h3>
              <p className="text-xs text-secondary-text mt-1">
                Cost: <span className="text-primary-purple font-semibold">{activeTool?.cost} Credits</span>
              </p>
            </div>

            <div className="p-4 rounded-xl bg-surface-container-high border border-outline text-xs text-secondary-text">
              AI processing will be connected in Phase 7. Upload an image to test local preview and comparison UI.
            </div>

            <button
              type="button"
              disabled={!uploadedProject}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-primary-purple to-secondary-blue text-white text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Process Image (Phase 7)
            </button>

            <button
              type="button"
              disabled
              className="w-full py-2.5 rounded-xl bg-surface-container-high border border-outline text-secondary-text text-sm font-medium inline-flex items-center justify-center gap-2 opacity-50 cursor-not-allowed"
            >
              <FiDownload className="w-4 h-4" />
              Download Result
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
