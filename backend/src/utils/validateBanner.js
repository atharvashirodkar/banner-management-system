const ALLOWED_TYPES = ['info', 'warning', 'success', 'maintenance'];

export function validateBanner(banner) {
    const {message, type, ttl } = banner;

    if(!message || typeof message !== 'string' ){
        return 'Banner message is required and must be a string.';
    }

    if(message.trim().length < 3){
        return 'Banner message is too short.'
    }

    if(type && !ALLOWED_TYPES.includes(type)){
        return `Invalid banner type. Allowed types are: ${ALLOWED_TYPES.join(', ')}.`;
    }

    if(ttl && (typeof ttl !== 'number' || ttl <= 0)){
        return 'TTL must be a positive number.';
    }
    
    return null; // No errors
}