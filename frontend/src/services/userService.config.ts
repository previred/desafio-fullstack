import mockService from "./userService.mock";
import realService from "./userService";

const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";

export default USE_MOCK ? mockService : realService;