import { useState } from 'react';

import Title from '../../../../components/ui/Title';

const tabs = ['All', 'Gaming', 'Business', 'Ultrabooks'];

function SectionTwo() {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <section className="mx-[80px] my-[72px]">
      <div className="flex justify-between items-center">
        <Title title="Featured this week" style="text-[30px]" />
        <div className="flex ">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded border border-(--color-line-soft) ${
                activeTab === tab ? 'bg-[#000000] text-[#eeeeee]' : 'bg-transparent text-[#000000]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div></div>
      </div>
    </section>
  );
}

export default SectionTwo;
