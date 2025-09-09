# 🔍 Restaurant Website - Course/Learning Terms Scan Results

## ❌ **Issues Found - Course/Learning References Still Present**

### 📁 **Files with Course References:**

#### Frontend Files:
1. **`frontend/index.html`** - Title and meta description still mention "Courseal" and "courses"
2. **`frontend/package-lock.json`** - Still references "courseal-frontend"
3. **`frontend/src/App.tsx`** - Still imports and routes to learning pages
4. **`frontend/src/pages/Register.tsx`** - Still mentions "courses", "learners", "instructors"
5. **`frontend/src/pages/Login.tsx`** - Still mentions "learning journey", "courses"
6. **`frontend/src/pages/Profile.tsx`** - Still mentions "courses", "learning"
7. **`frontend/src/pages/MyCourses.tsx`** - Entire file is course-focused
8. **`frontend/src/pages/Courses.tsx`** - Entire file is course-focused
9. **`frontend/src/pages/CourseDetail.tsx`** - Entire file is course-focused
10. **`frontend/src/pages/CreateCourse.tsx`** - Entire file is course-focused
11. **`frontend/src/pages/Enrollments.tsx`** - Entire file is enrollment-focused
12. **`frontend/src/pages/LearningPaths.tsx`** - Entire file is learning-focused
13. **`frontend/src/pages/LiveSessions.tsx`** - Still mentions "learning", "instructors"
14. **`frontend/src/pages/Messages.tsx`** - Still mentions "Courseal", "learning"
15. **`frontend/src/components/Navbar.tsx`** - Still has course-related navigation
16. **`frontend/src/components/Footer.tsx`** - Still mentions "learning", "courses"
17. **`frontend/src/components/CourseCard.tsx`** - Entire component is course-focused
18. **`frontend/src/lib/api.ts`** - Still has course and enrollment endpoints

#### Backend Files:
1. **`backend/app/Models/Enrollment.php`** - Still exists (should be Order)
2. **`backend/app/Models/Progress.php`** - Still exists (should be Reservation)
3. **`backend/app/Models/Course.php`** - Still exists (should be Restaurant)
4. **`backend/app/Models/Module.php`** - Still exists (should be MenuCategory)
5. **`backend/app/Models/Lesson.php`** - Still exists (should be MenuItem)

### 🔧 **Required Actions:**

#### Phase 1: Remove/Replace Course-Specific Files
- Delete or rename course-related pages
- Remove learning path functionality
- Remove enrollment system
- Remove course creation functionality

#### Phase 2: Update Remaining Files
- Update all UI text and descriptions
- Replace course terminology with restaurant terms
- Update navigation and routing
- Update API endpoints

#### Phase 3: Create Restaurant-Specific Components
- Create restaurant pages (Menu, Orders, Reservations)
- Create restaurant-specific components
- Update authentication for restaurant roles

## 🎯 **Immediate Next Steps:**

1. **Remove course-specific pages** that don't apply to restaurants
2. **Update remaining pages** to use restaurant terminology
3. **Create restaurant-specific pages** (Menu, Orders, Reservations)
4. **Update navigation** to reflect restaurant features
5. **Update API endpoints** for restaurant operations

## 📊 **Priority Order:**

### High Priority (Must Fix):
- `frontend/index.html` - Update title and description
- `frontend/src/App.tsx` - Remove course routes, add restaurant routes
- `frontend/src/pages/Register.tsx` - Update text for restaurant roles
- `frontend/src/pages/Login.tsx` - Update text for restaurant platform
- `frontend/src/components/Navbar.tsx` - Update navigation for restaurant

### Medium Priority:
- Remove course-specific pages (MyCourses, Courses, CourseDetail, etc.)
- Update Profile page for restaurant context
- Update Messages page for restaurant context

### Low Priority:
- Update Footer component
- Clean up remaining course references in documentation

The restaurant website needs significant frontend updates to remove all course/learning references and replace them with restaurant-specific functionality.

