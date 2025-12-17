import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'intro',
      ],
    },
    {
      type: 'category',
      label: 'Module 1: Physical AI Fundamentals',
      items: [
        {
          type: 'category',
          label: 'Chapter 1: Introduction to Physical AI',
          items: [
            'module-1/chapter-1',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 2: Fundamentals of Humanoid Robotics',
          items: [
            'module-1/chapter-2',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 3: Sensing and Perception in Physical AI',
          items: [
            'module-1/chapter-3',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 4: Control Systems for Physical AI',
          items: [
            'module-1/chapter-4',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 2: ROS 2 and Simulation',
      items: [
        {
          type: 'category',
          label: 'Chapter 5: ROS 2 Fundamentals for Physical AI',
          items: [
            'module-2/chapter-5',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 6: Simulation Environments for Humanoid Robotics',
          items: [
            'module-2/chapter-6',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 7: AI Integration in Humanoid Robotics',
          items: [
            'module-2/chapter-7',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 8: Deployment and Real-World Applications',
          items: [
            'module-2/chapter-8',
          ],
        },
      ],
    },
  ],
};

export default sidebars;