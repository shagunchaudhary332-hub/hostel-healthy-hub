
// ==========================================
// HOSTEL HEALTHY HUB - STUDENT PROFILE
// ==========================================

// Storage keys
const PROFILE_KEY = "hhhStudentProfile";
const QUIZ_PROGRESS_KEY = "hhhQuizProgress";

// ==========================================
// 1. GET SAVED STUDENT PROFILE
// ==========================================

function getProfile() {
  try {
    const savedProfile = localStorage.getItem(PROFILE_KEY);

    return savedProfile ? JSON.parse(savedProfile) : null;
  } catch (error) {
    console.error("Unable to read student profile:", error);
    return null;
  }
}

// ==========================================
// 2. GET QUIZ PROGRESS
// ==========================================

function getQuizProgress() {
  try {
    const savedProgress = JSON.parse(
      localStorage.getItem(QUIZ_PROGRESS_KEY) || "{}"
    );

    return {
      points: Number(savedProgress.points) || 0,
      quizzes: Number(savedProgress.quizzes) || 0,
      bestScore: Number(savedProgress.bestScore) || 0
    };
  } catch (error) {
    console.error("Unable to read quiz progress:", error);

    return {
      points: 0,
      quizzes: 0,
      bestScore: 0
    };
  }
}

// ==========================================
// 3. SHOW TOAST MESSAGE
// ==========================================

function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) {
    console.log(message);
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ==========================================
// 4. DISPLAY STUDENT PROFILE
// ==========================================

function displayProfile(profile) {
  if (!profile) return;

  const name = profile.studentName || "Student";

  // Display student name
  const displayName = document.getElementById("displayName");

  if (displayName) {
    displayName.textContent = name;
  }

  // Display course and semester
  const displayCourse = document.getElementById("displayCourse");

  if (displayCourse) {
    const course = profile.course || "Course not added";
    const semester = profile.semester
      ? ` · Semester ${profile.semester}`
      : "";

    displayCourse.textContent = course + semester;
  }

  // Display student avatar initials
  const avatar = document.getElementById("avatar");

  if (avatar) {
    const initials = name
      .trim()
      .split(/\s+/)
      .map(word => word.charAt(0))
      .join("")
      .substring(0, 2)
      .toUpperCase();

    avatar.textContent = initials || "S";
  }

  // Display additional student information
  const profileFields = {
    displayEmail: profile.studentEmail,
    displayCollege: profile.college,
    displayHostel: profile.hostel,
    displayStudentId: profile.studentId,
    displayCity: profile.city,
    displaySemester: profile.semester
  };

  Object.entries(profileFields).forEach(([id, value]) => {
    const element = document.getElementById(id);

    if (element) {
      element.textContent = value || "Not added";
    }
  });

  // ========================================
  // 5. DISPLAY QUIZ POINTS AND PROGRESS
  // ========================================

  const quizProgress = getQuizProgress();

  const profilePoints = document.getElementById("profilePoints");
  const profileQuizzes = document.getElementById("profileQuizzes");

  if (profilePoints) {
    profilePoints.textContent = quizProgress.points;
  }

  if (profileQuizzes) {
    profileQuizzes.textContent = quizProgress.quizzes;
  }

  const progress = Math.min(quizProgress.points, 100);

  const progressFill = document.getElementById("progressFill");
  const progressText = document.getElementById("progressText");

  if (progressFill) {
    progressFill.style.width = progress + "%";
  }

  if (progressText) {
    progressText.textContent =
      `${progress} of 100 points collected`;
  }

  const bestScore = document.getElementById("profileBestScore");

  if (bestScore) {
    bestScore.textContent = quizProgress.bestScore + "%";
  }
}

// ==========================================
// 6. SAVE STUDENT PROFILE
// ==========================================

function saveProfile(event) {
  event.preventDefault();

  const studentName = document.getElementById("studentName")?.value.trim();
  const studentEmail = document.getElementById("studentEmail")?.value.trim();
  const college = document.getElementById("college")?.value.trim();
  const hostel = document.getElementById("hostel")?.value.trim();
  const course = document.getElementById("course")?.value;
  const semester = document.getElementById("semester")?.value;
  const studentId = document.getElementById("studentId")?.value.trim();
  const city = document.getElementById("city")?.value.trim();

  // Check required information
  if (!studentName || !studentEmail || !course || !hostel) {
    showToast("Please fill in your name, email, course and hostel.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentEmail)) {
    showToast("Please enter a valid email address.");
    return;
  }

  // Create student profile
  const profile = {
    studentName,
    studentEmail,
    college,
    hostel,
    course,
    semester,
    studentId,
    city
  };

  // Save profile in browser
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));

    displayProfile(profile);

    showToast("Your profile has been saved successfully!");

    // Switch from edit mode to profile view if available
    const editSection = document.getElementById("editProfileSection");
    const viewSection = document.getElementById("profileViewSection");

    if (editSection) editSection.classList.add("hidden");
    if (viewSection) viewSection.classList.remove("hidden");

  } catch (error) {
    console.error("Unable to save profile:", error);
    showToast("Unable to save your profile. Please try again.");
  }
}

// ==========================================
// 7. LOAD SAVED PROFILE INTO FORM
// ==========================================

function loadProfile() {
  const profile = getProfile();

  if (!profile) {
    return;
  }

  const formFields = {
    studentName: profile.studentName,
    studentEmail: profile.studentEmail,
    college: profile.college,
    hostel: profile.hostel,
    course: profile.course,
    semester: profile.semester,
    studentId: profile.studentId,
    city: profile.city
  };

  Object.entries(formFields).forEach(([id, value]) => {
    const field = document.getElementById(id);

    if (field && value !== undefined && value !== null) {
      field.value = value;
    }
  });

  displayProfile(profile);
}

// ==========================================
// 8. EDIT PROFILE BUTTON
// ==========================================

function enableProfileEditing() {
  const editButton = document.getElementById("editProfileButton");

  if (!editButton) return;

  editButton.addEventListener("click", () => {
    const editSection = document.getElementById("editProfileSection");
    const viewSection = document.getElementById("profileViewSection");

    if (editSection) editSection.classList.remove("hidden");
    if (viewSection) viewSection.classList.add("hidden");

    document.getElementById("editProfileSection")
      ?.scrollIntoView({ behavior: "smooth" });
  });
}

// ==========================================
// 9. INITIALIZE PROFILE PAGE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  const profileForm = document.getElementById("profileForm");

  if (profileForm) {
    profileForm.addEventListener("submit", saveProfile);
  }

  loadProfile();
  enableProfileEditing();

  console.log("Hostel Healthy Hub Profile is ready!");
});
