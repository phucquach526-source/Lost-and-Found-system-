// function to test for vitest. i do use it on my project.js
// Navigation functions
export function goToLostPage() { 
    return "lostPage.html"; 
} 

export function goToFoundPage() { 
    return "foundPage.html"; 
} 

// Form validation for posts 
export function validatePost(contactInfo, itemDescription) { 
    if (!contactInfo || !itemDescription) return false; 
    return true; 
}