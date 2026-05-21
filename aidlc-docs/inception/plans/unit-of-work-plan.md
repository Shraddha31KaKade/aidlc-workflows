# Unit of Work Generation Plan

## Overview
This plan outlines the approach for decomposing the E-Commerce application into manageable units of work for the CONSTRUCTION phase. Each unit will go through Functional Design, NFR Requirements, NFR Design, and Code Generation stages.

---

## Planning Questions

Please answer the following questions to guide the unit decomposition process.

### Question 1: Unit Decomposition Strategy
How should the system be decomposed into units of work?

A) Single unit - Entire application as one monolithic unit (all features together)
B) Feature-based units - Separate unit for each major feature (Auth, Products, Cart, Orders)
C) Layer-based units - Separate units by layer (Frontend unit, Backend unit, Database unit)
D) Hybrid - Combine approaches (e.g., Frontend + Backend per feature)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

### Question 2: Development Sequencing
What order should units be developed in?

A) Sequential - One unit at a time in dependency order (foundation first)
B) Parallel - Multiple units simultaneously where dependencies allow
C) Critical path first - Prioritize units on critical path, parallelize others
X) Other (please describe after [Answer]: tag below)

[Answer]: A

### Question 3: Shared Components Strategy
How should shared components (utilities, middleware, models) be handled?

A) Separate foundation unit - Create shared/common unit first, others depend on it
B) Distributed - Each unit includes its own shared components
C) Integrated - Shared components developed as part of first unit that needs them
X) Other (please describe after [Answer]: tag below)

[Answer]: c

### Question 4: Database Schema Approach
How should the database schema be managed across units?

A) Single schema - All models in one Prisma schema, managed together
B) Per-unit schemas - Each unit has its own schema file, merged at build
C) Incremental - Schema built up as each unit is developed
X) Other (please describe after [Answer]: tag below)

[Answer]: A

### Question 5: Story-to-Unit Mapping
How should user stories be assigned to units?

A) Strict feature alignment - All stories for a feature go to that feature's unit
B) Cross-cutting - Stories may span multiple units based on implementation
C) User journey alignment - Stories grouped by complete user journeys
X) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Unit Generation Execution Plan

### Phase 1: Analyze Application Design
- [x] Review application design artifacts (components, services, dependencies)
- [x] Review user stories and feature areas
- [x] Identify natural boundaries and cohesive groupings
- [x] Assess dependencies between components
- [x] Determine optimal unit boundaries

### Phase 2: Define Units of Work
- [x] Create unit definitions based on approved decomposition strategy
- [x] Define unit responsibilities and scope
- [x] Assign components to units (pages, API routes, services, models)
- [x] Document unit purposes and deliverables
- [x] Ensure complete coverage of all components

### Phase 3: Map Dependencies
- [x] Identify dependencies between units
- [x] Create dependency matrix
- [x] Determine development sequence based on dependencies
- [x] Identify opportunities for parallel development
- [x] Document integration points between units

### Phase 4: Map Stories to Units
- [x] Assign each user story to appropriate unit(s)
- [x] Handle cross-cutting stories
- [x] Verify all stories are assigned
- [x] Document story distribution across units
- [x] Identify any story dependencies

### Phase 5: Validate Unit Boundaries
- [x] Check unit cohesion (related functionality grouped)
- [x] Check unit coupling (minimal dependencies)
- [x] Verify units are independently testable
- [x] Ensure units are appropriately sized (not too large or small)
- [x] Confirm units align with team structure (if applicable)

### Phase 6: Generate Documentation
- [x] Generate unit-of-work.md with unit definitions
- [x] Generate unit-of-work-dependency.md with dependency matrix
- [x] Generate unit-of-work-story-map.md with story assignments
- [x] Document development sequence and parallelization opportunities
- [x] Include code organization strategy (for greenfield)

---

## Unit Decomposition Criteria

### Cohesion Factors (Keep Together)
- **Feature cohesion**: Components that implement same feature
- **Data cohesion**: Components that work with same data models
- **Functional cohesion**: Components that serve same business capability
- **Communication cohesion**: Components that frequently interact

### Coupling Factors (Separate)
- **Independent deployment**: Units that can be deployed separately
- **Different change rates**: Units that change at different frequencies
- **Team boundaries**: Units owned by different teams
- **Technology boundaries**: Units using different tech stacks

### Size Considerations
- **Too large**: Unit takes more than 2-3 weeks to implement
- **Too small**: Unit can be completed in less than 2-3 days
- **Just right**: Unit represents 1-2 weeks of focused development

---

## Mandatory Artifacts

### unit-of-work.md
- Unit definitions with names and purposes
- Component assignments (what goes in each unit)
- Unit responsibilities and scope
- Deliverables for each unit
- Code organization strategy (greenfield)

### unit-of-work-dependency.md
- Dependency matrix showing relationships
- Development sequence recommendations
- Parallel development opportunities
- Integration points between units
- Shared component strategy

### unit-of-work-story-map.md
- Story-to-unit assignments
- Story distribution across units
- Cross-cutting story handling
- Story dependencies
- Coverage verification

---

**Plan Status**: Clarification Needed  
**Next Step**: User answers clarification question below

---

## Clarification Question

I detected a potential ambiguity in your answers that needs clarification:

### Clarification: Layer-Based Units with Story Mapping

You selected:
- **Q1**: Layer-based units (Frontend unit, Backend unit, Database unit)
- **Q5**: Strict feature alignment (All stories for a feature go to that feature's unit)

**Issue**: User stories describe complete features (e.g., "Add to Cart"), but layer-based units separate frontend from backend. A single story typically requires both frontend and backend implementation.

### How should stories be handled with layer-based decomposition?

A) Stories span multiple units - Each story implemented across Frontend, Backend, and Database units
B) Stories assigned to primary unit - Story goes to the unit doing most work (usually Backend)
C) Reconsider decomposition - Use single monolithic unit instead (all layers together)
D) Reconsider decomposition - Use feature-based units instead (each feature has its own frontend + backend)
X) Other (please describe after [Answer]: tag below)

[Answer]: 
