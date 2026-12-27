import { postLead, startVisits } from './shared/visits';

export { setVisitLang, trackAct } from './shared/visits';

export const startVisitTracking = () => startVisits('resume');

export const sendLead = (form, website) => postLead('resume', form, website);
