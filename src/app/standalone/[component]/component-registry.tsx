// Component imports
import AccordionLast from "@/app/docs/accordion-last/accordion-last-view";
import AccordionPage from "@/app/docs/accordion/accordion-view";
import CustomAccordion from "@/app/docs/accordion/examples/multiple";
import AmazonGiftCard from "@/app/docs/amazongift/amazongift-view";
import BadgeView from "@/app/docs/badge/badge-view";
import BentoGridCom from "@/app/docs/bento-grid/bento-grid-view";
import ActionButton from "@/app/docs/button/action";
import ButtonView from "@/app/docs/button/button-view";
import CommerceButton from "@/app/docs/button/commerce";
import OnlyIconButton from "@/app/docs/button/only";
import OthersButton from "@/app/docs/button/others";
import RightIconButton from "@/app/docs/button/righticon";
import SocialButton from "@/app/docs/button/social-button";
import CardView from "@/app/docs/card/card-view";
import Carousel from "@/app/docs/carousel/carousel-view";
import CarouselCards from "@/app/docs/carousel/enhanced-carousel-view";
import EnhancedCarousel from "@/app/docs/carousel/enhanced-carousel-view";
import ImageCarousel from "@/app/docs/carousel/imagecarousel-view";
import CodeProfile from "@/app/docs/codeprofile/codeprofile-view";
import ComboBoxView from "@/app/docs/combo-box/combo-box-view";
import CopyButton from "@/app/docs/copybutton/copybutton-view";
import CopyButton2 from "@/app/docs/copybutton/examples/commands";
import DecryptingText from "@/app/docs/decrypting/decrypting-view";
import ColorfulDock from "@/app/docs/dock/colorful-dock";
import Dock from "@/app/docs/dock/dock";
import FloatingDock from "@/app/docs/dock/floating-dock";
import MinimalDock from "@/app/docs/dock/minimal-dock";
import SimpleDock from "@/app/docs/dock/simple-dock";
import DocTabs from "@/app/docs/doctabs/doctabs-view";
import DocTabsGradient from "@/app/docs/doctabs/examples/gradient";
import DocTabsVertical from "@/app/docs/doctabs/examples/vertical";
import Dropdown from "@/app/docs/dropdown/basic-dropdown";
import NotificationDropdown from "@/app/docs/dropdown/notification-dropdown";
import SimpleDropdown from "@/app/docs/dropdown/simple-dropdown";
import UserProfileDropdown from "@/app/docs/dropdown/user-profile-dropdown";
import FileTree from "@/app/docs/filetree/filetree-view";
import FileTree2 from "@/app/docs/filetree/examples/small";
import FlipwordsView from "@/app/docs/flipwords/flipwords-view";
import Footer from "@/app/docs/footer/footer";
import Footer2 from "@/app/docs/footer/footer2";
import Footer3 from "@/app/docs/footer/footer3";
import ForgotPassword from "@/app/docs/forgotpassword/forgotpassword";
import FuzzySearch from "@/app/docs/fuzzy/fuzzy-view";
import GradientView from "@/app/docs/gradient/gradient-view";
import HeroSection from "@/app/docs/hero/hero";
import Hero2 from "@/app/docs/hero/hero2";
import Login from "@/app/docs/login/login-view";
import SpotlightCardView from "@/app/docs/spotlightcard/spotlightcard-view";
import MultiSelectorView from "@/app/docs/multiselector/multiselector-view";
import MasonaryView from "@/app/docs/masonary/masonary-view";
import FallingGlitchView from "@/app/docs/falling-glitch/falling-glitch-view";
import MovingGridView from "@/app/docs/moving-grid/moving-grid-view";
import RetroButtonView from "@/app/docs/retro-button/retro-button-view";
import RetroCardView from "@/app/docs/retro-card/retro-card-view";
import RetroAccordionView from "@/app/docs/retro-style-accordion/retro-style-accordion-view";
import RetroFormView from "@/app/docs/retro-style-form/retro-style-form-view";
import MagicCardView from "@/app/docs/magic/magic-view";
import MarqueeView from "@/app/docs/marquee/marquee-view";
import AnimationModalView from "@/app/docs/modal/animation-modal";
import BasicModalView from "@/app/docs/modal/basic-modal";
import ConfirmationModalView from "@/app/docs/modal/confirmation-modal";
import FormModalView from "@/app/docs/modal/form-modal";
import SizeVariantsView from "@/app/docs/modal/size-variants";
import SuccessModalView from "@/app/docs/modal/success-modal";
import Header from "@/app/docs/navbar/header";
import Header2 from "@/app/docs/navbar/header2";
import Navbar from "@/app/docs/navbar/navbar";
import Network from "@/app/docs/network/network-view";
import NftMarketplace from "@/app/docs/nftmarketplace/nftmarketplace-view";
import OrbitsView from "@/app/docs/orbits/orbits-view";
import OrbitMesh from "@/app/docs/orbits/examples/mesh";
import OrbitSpider from "@/app/docs/orbits/examples/spider";
import OrbitSpokes from "@/app/docs/orbits/examples/spokes";
import PasswordInput from "@/app/docs/password/password-view";
import StrongPassword from "@/app/docs/password/strongPassword";
import PortfolioView from "@/app/docs/portfolio/portfolio-view";
import Pricing from "@/app/docs/pricing/pricing";
import Pricing2 from "@/app/docs/pricing/pricing2";
import SimplePricing from "@/app/docs/pricing/pricing3";
import Prompt from "@/app/docs/prompt/prompt-view";
import Search from "@/app/docs/search/search-view";
import Shimmer from "@/app/docs/shimmer/shimmer";
import TabsClassicView from "@/app/docs/tabs-classic/tabs-view-classic";
import TabsFancyView from "@/app/docs/tabs-fancy/tabs-view-fancy";
import TabsView from "@/app/docs/tabs/tabs-view";
import Testimonial from "@/app/docs/testimonial/testimonial";
import Testimonial2 from "@/app/docs/testimonial/testimonial2";
import TextReveal from "@/app/docs/textreveal/textreveal-view";
import ToastView from "@/app/docs/toast/toast-view";
import TwoStep from "@/app/docs/twostep/twostep-view";

// Component registry mapping component names to their view components
export const ComponentRegistry: Record<string, React.ComponentType> = {
  button: ButtonView,
  "social-button": SocialButton,
  "action-button": ActionButton,
  "right-icon-button": RightIconButton,
  "icon-only-button": OnlyIconButton,
  "commerce-button": CommerceButton,
  "other-buttons": OthersButton,
  card: CardView,
  flipwords: FlipwordsView,
  twostep: TwoStep,
  search: Search,
  password: PasswordInput,
  "strong-password": StrongPassword,
  prompt: Prompt,
  dropdown: Dropdown,
  "simple-dropdown": SimpleDropdown,
  "user-profile-dropdown": UserProfileDropdown,
  "notification-dropdown": NotificationDropdown,
  dock: Dock,
  "floating-dock": FloatingDock,
  "minimal-dock": MinimalDock,
  "colorful-dock": ColorfulDock,
  "simple-dock": SimpleDock,
  accordion: AccordionPage,
  "accordion-last": AccordionLast,
  amazongift: AmazonGiftCard,
  "amazon-gift-card": AmazonGiftCard,
  codeprofile: CodeProfile,
  "code-profile": CodeProfile,
  decrypting: DecryptingText,
  "decrypting-text": DecryptingText,
  fuzzy: FuzzySearch,
  "fuzzy-search": FuzzySearch,
  login: Login,
  pricing: Pricing,
  "pricing-2": Pricing2,
  "pricing-3": SimplePricing,
  tabs: TabsView,
  "tabs-classic": TabsClassicView,
  "classic-tabs": TabsClassicView,
  "tabs-fancy": TabsFancyView,
  "fancy-tabs": TabsFancyView,
  textreveal: TextReveal,
  "text-reveal": TextReveal,
  carousel: Carousel,
  "enhanced-carousel": EnhancedCarousel,
  customAccordion: CustomAccordion,
  testimonial: Testimonial,
  "testimonial-2": Testimonial2,
  footer: Footer,
  "footer-2": Footer2,
  "footer-3": Footer3,
  toast: ToastView,
  badge: BadgeView,
  "copy-button": CopyButton,
  "copy-button-2": CopyButton2,
  "file-tree": FileTree,
  "file-tree-2": FileTree2,
  "forgot-password": ForgotPassword,
  gradient: GradientView,
  magic: MagicCardView,
  "retro-style-form": RetroFormView,
  "retro-style-accordion": RetroAccordionView,
  "retro-card": RetroCardView,
  "retro-button": RetroButtonView,
  "moving-grid": MovingGridView,
  "falling-glitch": FallingGlitchView,
  masonary: MasonaryView,
  multiselector: MultiSelectorView,
  spotlightcard: SpotlightCardView,
  "magic-card": MagicCardView,
  marquee: MarqueeView,
  navbar: Navbar,
  header: Header,
  "header-2": Header2,
  network: Network,
  shimmer: Shimmer,
  "doc-tabs": DocTabs,
  "doc-tabs-gradient": DocTabsGradient,
  "doc-tabs-vertical": DocTabsVertical,
  orbits: OrbitsView,
  "nexus-orb": OrbitSpokes,
  "nexus-orb-sup": OrbitMesh,
  spider: OrbitSpider,
  hero: HeroSection,
  "hero-2": Hero2,
  portfolio: PortfolioView,
  NftMarketplace: NftMarketplace,
  nftmarketplace: NftMarketplace,
  ImageCarousel: ImageCarousel,
  CarouselCards: CarouselCards,
  AccordionSection: AccordionPage,
  BentoGridCom: BentoGridCom,
  "bento-grid": BentoGridCom,
  modal: BasicModalView,
  "animation-modals": AnimationModalView,
  "modal-sizes": SizeVariantsView,
  "form-modal": FormModalView,
  "confirmation-modals": ConfirmationModalView,
  "success-modals": SuccessModalView,
  "combo-box": ComboBoxView,
  // Add more components here...
};
