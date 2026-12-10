import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import ErrorBoundary from './components/layout/ErrorBoundary.jsx';
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import Agentforce from './pages/Agentforce.jsx';
import AgentforceHow from './pages/AgentforceHow.jsx';
import AgentforceWhy from './pages/AgentforceWhy.jsx';
import AgentforceTopic from './pages/AgentforceTopic.jsx';
import Sales from './pages/Sales.jsx';
import SalesTopic from './pages/SalesTopic.jsx';
import ProductTopic from './pages/ProductTopic.jsx';
import Service from './pages/Service.jsx';
import Marketing from './pages/Marketing.jsx';
import Commerce from './pages/Commerce.jsx';
import Revenue from './pages/Revenue.jsx';
import FieldService from './pages/FieldService.jsx';
import EmployeeService from './pages/EmployeeService.jsx';
import Data360 from './pages/Data360.jsx';
import Tableau from './pages/Tableau.jsx';
import Slack from './pages/Slack.jsx';
import Platform from './pages/Platform.jsx';
import Pricing from './pages/Pricing.jsx';
import PricingDetail from './pages/PricingDetail.jsx';
import Contact from './pages/Contact.jsx';
import CustomerStories from './pages/CustomerStories.jsx';
import CustomerTopic from './pages/CustomerTopic.jsx';
import Industries from './pages/Industries.jsx';
import Automotive from './pages/Automotive.jsx';
import IndustryTopic from './pages/IndustryTopic.jsx';
import Events from './pages/Events.jsx';
import EventTopic from './pages/EventTopic.jsx';
import SupportServices from './pages/SupportServices.jsx';
import SupportTopic from './pages/SupportTopic.jsx';
import CompanyOurStory from './pages/CompanyOurStory.jsx';
import CompanyTopic from './pages/CompanyTopic.jsx';
import LearningResources from './pages/LearningResources.jsx';
import LearningTopic from './pages/LearningTopic.jsx';
import SmallBusiness from './pages/SmallBusiness.jsx';
import CRM from './pages/CRM.jsx';
import NetZero from './pages/NetZero.jsx';
import Login from './pages/Login.jsx';
import MarketingCloudLogin from './pages/MarketingCloudLogin.jsx';
import TrailblazerLogin from './pages/TrailblazerLogin.jsx';
import GetStarted from './pages/GetStarted.jsx';
import SalesFreeTrial from './pages/SalesFreeTrial.jsx';
import SignUp from './pages/SignUp.jsx';
import VerifyEmail from './pages/VerifyEmail.jsx';
import GuidedSetup from './pages/GuidedSetup.jsx';
import SalesforceOrg from './pages/SalesforceOrg.jsx';
import CampaignForm from './pages/CampaignForm.jsx';
import CustomerStoryDetail from './pages/CustomerStoryDetail.jsx';
import NotFound from './pages/NotFound.jsx';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    function handleInternalAnchorClick(event) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target?.closest?.('a[href]');
      if (!anchor || anchor.hasAttribute('download')) return;
      const rawHref = anchor.getAttribute('href');
      if (!rawHref || !rawHref.startsWith('/') || rawHref.startsWith('//')) return;
      event.preventDefault();
      navigate(rawHref);
    }

    document.addEventListener('click', handleInternalAnchorClick);
    return () => document.removeEventListener('click', handleInternalAnchorClick);
  }, [navigate]);

  return null;
}

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<SignUp />} />
          <Route path="register" element={<SignUp />} />
          <Route path="onboarding" element={<GuidedSetup />} />
          <Route path="guided-setup" element={<GuidedSetup />} />
          <Route path="org" element={<SalesforceOrg />} />
          <Route path="org/*" element={<SalesforceOrg />} />
          <Route path="account" element={<SalesforceOrg />} />
          <Route path="verify-email" element={<VerifyEmail />} />
          <Route path="get-started" element={<GetStarted />} />
          <Route path="free-trial/sales" element={<SalesFreeTrial />} />
          <Route path="form/signup/freetrial-sales" element={<SalesFreeTrial />} />
          <Route path="login/marketing-cloud" element={<MarketingCloudLogin />} />
          <Route path="login/trailblazer" element={<TrailblazerLogin />} />
          <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/agentforce" element={<Agentforce />} />
          <Route path="products/agentforce/how-it-works" element={<AgentforceHow />} />
          <Route path="products/agentforce/why" element={<AgentforceWhy />} />
          <Route path="products/agentforce/builder" element={<AgentforceTopic topic="builder" />} />
          <Route path="products/agentforce/voice" element={<AgentforceTopic topic="voice" />} />
          <Route path="products/agentforce/dev-tools" element={<AgentforceTopic topic="dev-tools" />} />
          <Route path="products/agentforce/agentexchange" element={<AgentforceTopic topic="agentexchange" />} />
          <Route path="products/agentforce/regrello" element={<AgentforceTopic topic="regrello" />} />
          <Route path="products/agentforce/use-cases" element={<AgentforceTopic topic="use-cases" />} />
          <Route path="products/sales" element={<Sales />} />
          <Route path="products/sales/:topic" element={<SalesTopic />} />
          <Route path="products/service" element={<Service />} />
          <Route path="products/service/:topic" element={<ProductTopic family="service" />} />
          <Route path="products/marketing" element={<Marketing />} />
          <Route path="products/marketing/:topic" element={<ProductTopic family="marketing" />} />
          <Route path="products/commerce" element={<Commerce />} />
          <Route path="products/commerce/innovation" element={<ProductTopic family="commerce" topic="innovations" />} />
          <Route path="products/commerce/:topic" element={<ProductTopic family="commerce" />} />
          <Route path="products/revenue-management" element={<Revenue />} />
          <Route path="products/field-service" element={<FieldService />} />
          <Route path="products/it-hr-service" element={<EmployeeService />} />
          <Route path="products/data" element={<Data360 />} />
          <Route path="products/data/:topic" element={<ProductTopic family="data" />} />
          <Route path="products/analytics" element={<Tableau />} />
          <Route path="products/analytics/:topic" element={<ProductTopic family="analytics" />} />
          <Route path="products/slack" element={<Slack />} />
          <Route path="products/slack/:topic" element={<ProductTopic family="slack" />} />
          <Route path="products/platform" element={<Platform />} />
          <Route path="products/platform/:topic" element={<ProductTopic family="platform" />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="pricing/plans/:slug" element={<PricingDetail />} />
          <Route path="pricing/:topic" element={<ProductTopic family="pricing-tools" />} />
          <Route path="contact" element={<Contact />} />
          <Route path="customer-stories" element={<CustomerStories />} />
          <Route path="customer-stories/:slug" element={<CustomerStoryDetail />} />
          <Route path="customers/:topic" element={<CustomerTopic />} />
          <Route path="industries" element={<Industries />} />
          <Route path="industries/automotive" element={<Automotive />} />
          <Route path="industries/:topic" element={<IndustryTopic />} />
          <Route path="events" element={<Events />} />
          <Route path="events/:topic" element={<EventTopic />} />
          <Route path="learning" element={<LearningResources />} />
          <Route path="learning/resources" element={<LearningResources />} />
          <Route path="learning/:topic" element={<LearningTopic />} />
          <Route path="small-business" element={<SmallBusiness />} />
          <Route path="small-business/:topic" element={<ProductTopic family="small-business" />} />
          <Route path="crm" element={<CRM />} />
          <Route path="crm/:topic" element={<ProductTopic family="crm" />} />
          <Route path="net-zero" element={<NetZero />} />
          <Route path="net-zero/:topic" element={<ProductTopic family="net-zero" />} />
          <Route path="customer-success" element={<SupportServices />} />
          <Route path="customer-success/:topic" element={<ProductTopic family="customer-success" />} />
          <Route path="partners" element={<ProductTopic family="partners" topic="overview" />} />
          <Route path="partners/:topic" element={<ProductTopic family="partners" />} />
          <Route path="support" element={<SupportServices />} />
          <Route path="support/:topic" element={<SupportTopic />} />
          <Route path="company" element={<CompanyOurStory />} />
          <Route path="company/our-story" element={<CompanyOurStory />} />
          <Route path="company/:topic" element={<CompanyTopic />} />
          <Route path="form/*" element={<CampaignForm />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
