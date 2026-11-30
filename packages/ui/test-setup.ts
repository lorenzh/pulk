import { GlobalRegistrator } from "@happy-dom/global-registrator";

// Preloaded for every test of the repository (bunfig.toml): it registers happy-dom's window,
// document and DOM classes as globals so that component tests can render with Testing Library.
GlobalRegistrator.register();
