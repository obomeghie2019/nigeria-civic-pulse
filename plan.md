# Implementation Plan - COMMUNITY-FIRST Web App

COMMUNITY-FIRST is a community-driven web application for Nigeria, allowing residents and those abroad to share ideas, report issues (security, infrastructure, social amenities), and stay connected with their home communities across all 37 states (including FCT).

## Scope Summary
- **Landing Page:** Hero section, mission statement, and high-level stats.
- **Community Discovery:** Browse by State (36 + FCT) and specific local communities.
- **Community Feed:** Post ideas, issues (security, infrastructure), and updates.
- **Reporting System:** Categorized reports (Security, Infrastructure, Amenities, Challenges).
- **Client-Side Persistence:** Use `localStorage` to simulate data persistence for posts and reports (as Supabase is out of scope).
- **Responsive Design:** Mobile-first approach for accessibility.

## Non-Goals
- Real-time chat/messaging.
- Server-side database or remote authentication.
- File/Image uploads to a cloud server (simulated via base64 or placeholder URLs).
- Integration with government APIs.

## Assumptions & Open Questions
- **Data Source:** I will use a static list of the 36 Nigerian states + FCT. For local communities, I will provide a representative sample or allow users to "create" them in local state.
- **Auth:** Simulated user identity (stored in localStorage) to allow posting.

## Affected Areas
- **UI Components:** Navigation, State/Community selectors, Post Cards, Report Forms.
- **State Management:** React state + LocalStorage for data persistence.
- **Routing:** React Router for State and Community-specific views.

## Ordered Phases

### Phase 1: Foundation & Data Setup
- Initialize routing and basic layout.
- Create static data structures for Nigerian States.
- Set up a robust `localStorage` hook for data persistence.
- **Owner:** `frontend_engineer`

### Phase 2: Navigation & Discovery UI
- Build the Landing Page.
- Implement the "State Browser" and "Community Search" functionality.
- Create the sidebar/header navigation.
- **Owner:** `frontend_engineer`

### Phase 3: Community Interaction & Reporting
- Implement the Community Feed (viewing posts).
- Build the "New Post/Report" form with categories (Security, Infrastructure, etc.).
- Add "Idea Sharing" vs "Issue Reporting" toggle/types.
- **Owner:** `frontend_engineer`

### Phase 4: Refinement & Polish
- Add filtering (by category/urgency).
- Polish CSS/Animations for a modern "Community" feel.
- Ensure full responsiveness for mobile users.
- **Owner:** `quick_fix_engineer`

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Setup routing, static state data, and core layout.
2. frontend_engineer — Build the main UI components for discovery and posting.
3. quick_fix_engineer — Final styling, responsive checks, and bug fixes.

**Per-agent instructions:**

### 1. frontend_engineer
- **Phases:** 1, 2, 3
- **Scope:** 
    - Install `react-router-dom` and `lucide-react`.
    - Create a `src/data/states.ts` with all 37 Nigerian entities.
    - Implement `App.tsx` with routes: `/` (Home), `/state/:stateId`, `/state/:stateId/:communityId`.
    - Build a "Community Card" and "Post Card" component.
    - Implement a centralized `useLocalStorage` hook to manage `posts` and `communities`.
    - Create the "Report Issue" form with a category dropdown (Security, Infrastructure, etc.).
- **Files:** `src/App.tsx`, `src/components/`, `src/hooks/use-local-storage.ts`, `src/data/states.ts`
- **Depends on:** none
- **Acceptance criteria:** Users can navigate to any Nigerian state, see a list of communities, and submit a "Post" or "Report" that persists on refresh.

### 2. quick_fix_engineer
- **Phases:** 4
- **Scope:** 
    - Review all UI components for consistent padding and colors.
    - Ensure the "Issue" categories have distinct visual badges (e.g., Red for Security, Orange for Infrastructure).
    - Fix any overflow issues on mobile screens.
- **Files:** `src/index.css`, `src/components/ui/`
- **Depends on:** Phase 3
- **Acceptance criteria:** The app looks professional, is mobile-responsive, and has clear visual hierarchy for different types of community reports.
