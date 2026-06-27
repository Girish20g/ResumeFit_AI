# 🚀 Storybook Quick Start

## Get Started in 30 Seconds

### 1. Start Storybook
```bash
cd client
npm run storybook
```

Your browser will open at **http://localhost:6006**

### 2. Explore Components
- **Left panel**: Browse all 6 components organized by feature
- **Canvas**: View the selected component
- **Controls (bottom)**: Change props and see live updates
- **Docs tab**: Read auto-generated documentation

### 3. Try It Out
1. Click "Auth/Components/Button" in the left panel
2. Try different stories: Primary, Secondary, Loading, Disabled
3. Use the Controls panel to modify props
4. Click other components to explore

---

## What You Have

| Component | Stories |
|-----------|---------|
| **Button** | Primary, Secondary, Loading, Disabled, FullWidth, Submit |
| **FormInput** | Email, Password, Text, Error, Disabled, WithToggle |
| **FormContainer** | LoginForm, RegisterForm, SimpleForm |
| **FileUpload** | Default, WithError, Disabled, WithFileSelected |
| **SectionCard** | 6 variations with different content types |
| **ReportCard** | 4 score states (Excellent, Good, Low, Deleting) |

---

## Key Features to Explore

### 🎮 Interactive Controls
Every component has props you can change in real-time:
- Toggle booleans
- Select options
- Type text values
- See instant live preview

### 📖 Auto-Generated Docs
Click the "Docs" tab to see:
- Component description
- Full prop documentation
- Type information
- Usage examples

### 🎨 Different States
Each component shows multiple states:
- Normal/default
- Loading
- Error
- Disabled
- Success

---

## For Your CV/Portfolio

### Build for Deployment
```bash
npm run build-storybook
```

Then deploy `storybook-static/` folder to:
- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**
- Any static host

### Share Your Work
```markdown
**My Storybook Component Library:**
[View Interactive Components](https://your-deployed-storybook.com)

Features:
- 6 documented React components
- 25+ interactive stories
- Loading, error, and disabled states
- Responsive design patterns
```

### Talk About It in Interviews
> "I use Storybook to develop components in isolation. 
> Each component has multiple story variations showing 
> different states. The interactive documentation helps 
> both developers and designers understand how components work."

---

## Add More Stories

Want to create a story for another component?

1. Create file: `src/components/[Component]/[Component].stories.tsx`
2. Copy the pattern from existing stories
3. Update the title and component import
4. Define your stories
5. Restart Storybook (or it auto-reloads)

Example:
```typescript
import type { Meta, StoryObj } from '@storybook/react';
import MyComponent from './index';

const meta = {
  title: 'MySection/MyComponent',
  component: MyComponent,
  tags: ['autodocs'],
} satisfies Meta<typeof MyComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { /* your props */ }
};

export const Loading: Story = {
  args: { loading: true }
};
```

---

## Learn More

📚 **Full Guide**: Read `STORYBOOK_GUIDE.md` for comprehensive documentation  
📋 **Summary**: Check `STORYBOOK_SUMMARY.md` for what was integrated  
🔗 **Official Docs**: https://storybook.js.org/docs/react

---

## Common Commands

```bash
# Development
npm run storybook              # Run locally at http://localhost:6006

# Production
npm run build-storybook       # Build for deployment

# Clean and reinstall (if issues)
rm -rf node_modules storybook-static
npm install --legacy-peer-deps
npm run storybook
```

---

## Next Steps

1. ✅ Run `npm run storybook` 
2. ✅ Explore all 6 components and their stories
3. ✅ Try changing props in the Controls panel
4. ✅ Read component documentation in the Docs tab
5. ✅ Build and deploy for your portfolio: `npm run build-storybook`
6. ✅ Add more stories for other components
7. ✅ Share the link in your CV and GitHub profile

---

## Troubleshooting

**Storybook won't start?**
```bash
npm install --legacy-peer-deps
npm run storybook
```

**Stories not showing?**
- Make sure file ends with `.stories.tsx`
- Restart Storybook

**Styles look weird?**
- Check that SCSS files are imported in components
- Verify .storybook/preview.ts imports global styles

---

**You're all set! 🎉 Start with `npm run storybook` and explore your component library!**
