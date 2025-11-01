import React, { Suspense } from "react";
import { Route, Routes, BrowserRouter, Navigate } from "react-router-dom";
import PrivateRoute from "./Components/PrivateRoute/PrivateRoute";
import "./BatchingPlant/App.css";
import CircularProgress from "@mui/joy/CircularProgress";

import { Provider } from "react-redux";
import { store, persistor } from "./App/Store/PersistReducer";
import { PersistGate } from "redux-persist/integration/react";
import OemviewTable from "./Containers/OEM/OemviewTable";
import BoomPumpReport from "./Containers/Customer/Dashboard/BoomPump/BoomPumpReport";
import BoomKmRunReport from "./Containers/Customer/Reports/BoomPump/BoomKmRunReport";
import BoomTripReportDetails from "./Containers/Customer/Reports/BoomPump/BoomTripReport";
import BoomOnOffReport from "./Containers/Customer/Reports/BoomPump/BoomOnOffReport";
import BoomRunHoursReport from "./Containers/Customer/Reports/BoomPump/BoomRunHoursReport";
import BoomFuelReport from "./Containers/Customer/Reports/BoomPump/BoomFuelReport";
import ExcavatorReport from "./Containers/Customer/Dashboard/Excavator/ExcavatorReport";
import ExcavatorKmRunDetails from "./Containers/Customer/Reports/Excavator/ExcavatorKmRunReport";
import ExcavatorTripReport from "./Containers/Customer/Reports/Excavator/ExcavatorTripReport";
import ExcavatorRunHrsReport from "./Containers/Customer/Reports/Excavator/ExcavatorRunHrsReport";
import ExcavatorFuelPerReport from "./Containers/Customer/Reports/Excavator/ExcavatorFuelReport";
import ExcavatorOnOffReport from "./Containers/Customer/Reports/Excavator/ExcavatorOnOffReport";
import SLMReport from "./Containers/Customer/Dashboard/SLM/SLMReport";
import SlmBatchreport from "./Containers/Customer/Reports/SLM/SlmBatchReport";
import SlmKmRunReport from "./Containers/Customer/Reports/SLM/SlmKmRunReport";
import SlmConsumptionReport from "./Containers/Customer/Reports/SLM/SlmConsumptionReport";
import SlmTripReport from "./Containers/Customer/Reports/SLM/SlmTripReport";
import SlmOnOffReport from "./Containers/Customer/Reports/SLM/SlmOnOffReport";
import SlmRunHrsReport from "./Containers/Customer/Reports/SLM/SlmRunHrsReport";
import SlmProductionReport from "./Containers/Customer/Reports/SLM/SlmProductionReport";
import CrawlerCraneReport from "./Containers/Customer/Dashboard/CrawlerCrane/CrawlerCraneReport";
import CrawlerCraneKmRunReport from "./Containers/Customer/Reports/CrawlerCrane/CrawlerCraneKmRunReport";
import CrawlerCraneFuelPerReport from "./Containers/Customer/Reports/CrawlerCrane/CrawlerCraneFuelperReport";
import CrawlerCraneTripReport from "./Containers/Customer/Reports/CrawlerCrane/CrawlerCraneTripReports";
import CrawlerCraneOnOffReport from "./Containers/Customer/Reports/CrawlerCrane/CrawlerCraneOnOffReport";
import CrawlerCraneRunHrsReport from "./Containers/Customer/Reports/CrawlerCrane/CrawlerCraneRunHrsReport";
import PilingRigReport from "./Containers/Customer/Dashboard/PilingRig/PilingRigReport";
import PilingRigKmRunReport from "./Containers/Customer/Reports/PilingRig/PilingRigKmRunReport";
import PilingRigTripReport from "./Containers/Customer/Reports/PilingRig/PilingRigTripReport";
import PilingRigOnOffReport from "./Containers/Customer/Reports/PilingRig/PilingRigOnOffReport";
import PilingRigRunHrsReport from "./Containers/Customer/Reports/PilingRig/PilingRigRunHrsReport";
import PilingRigFuelPerformanceReport from "./Containers/Customer/Reports/PilingRig/PilingRigFuelPerformanceReport";
import SLMFuel from "./Containers/Customer/Analytics/SLM/SLMFuel";
import SLMHours from "./Containers/Customer/Analytics/SLM/SLMHours";
import SLMTemp from "./Containers/Customer/Analytics/SLM/SLMTemp";
import ReachStackerDash from "./Containers/Customer/Dashboard/ReachStacker/ReachStackerDash";
import HDDdash from "./Containers/Customer/Dashboard/HDD/HDDdash";
import PilingRigAnime from "./Containers/Customer/Dashboard/PilingRig/PilingRigAnime";
import BoompumpFuel from "./Containers/Customer/Analytics/BoomPump/BoompumpFuel";
import BoompumpHours from "./Containers/Customer/Analytics/BoomPump/BoompumpHours";
import { BoompumpTemp } from "./Containers/Customer/Analytics/BoomPump/BoompumpTemp";
import AssetInformation from "./Containers/Customer/Configurator/AssetInformation";
import LoginDetails from "./Containers/Customer/Configurator/LoginDetails";
import ReachStackerHours from "./Containers/Customer/Analytics/ReachStacker/ReachStackerHours";
import SLMConcDash from "./Containers/Customer/Dashboard/SLM/SLMConcDash";
import WheelLoaderHours from "./Containers/Customer/Analytics/WheelLoader/WheelLoaderHours";
import BoomConcDash from "./Containers/Customer/Dashboard/BoomPump/BoomConcDash";
import StPumpConcDash from "./Containers/Customer/Dashboard/StationaryPump/StPumpConcDash";
import WheelLoaderReport from "./Containers/Customer/Reports/WheelLoader/WheelLoaderReport";
import WheelLoaderKmRunReport from "./Containers/Customer/Reports/WheelLoader/WheelLoaderKmsRunReport";
import WheelLoaderTripReport from "./Containers/Customer/Reports/WheelLoader/WheelLoaderTripReport";
import WheelLoaderOnOffReport from "./Containers/Customer/Reports/WheelLoader/WheelLoaderOnOffReport";
import WheelLoaderRunHrsReport from "./Containers/Customer/Reports/WheelLoader/WheelLoaderRunHrsReport";

import ReachStackerFuel from "./Containers/Customer/Analytics/ReachStacker/ReachStackerFuel";
import PilingRigFuel from "./Containers/Customer/Analytics/PilingRig/PilingRigFuel";
import PilinRigHours from "./Containers/Customer/Analytics/PilingRig/PilinRigHours";
import HddRunHrs from "./Containers/Customer/Analytics/HDD/HddRunHrs";
import ConcPumpRunHoursReport from "./Containers/Customer/Reports/ConcretePump/ConcPumpRunHoursReport";
import ConcPumpONOFFReport from "./Containers/Customer/Reports/ConcretePump/ConcPumpONOFFReport";
import ConcPumpTripReport from "./Containers/Customer/Reports/ConcretePump/ConcPumpTripReport";
import ConcPumpKmRunReport from "./Containers/Customer/Reports/ConcretePump/ConcPumpKmRunReport";
import ConcPumpReports from "./Containers/Customer/Dashboard/StationaryPump/ConcPumpReports";
import PilingRigConsumption from "./Containers/Customer/Analytics/PilingRig/PilingRigConsumption";
import PilingRigAlarm from "./Containers/Customer/Analytics/PilingRig/PilingRigAlarm";
import { OemMaintanance } from "./Containers/OEM/OemMaintanance";
import ReachStackerConsumption from "./Containers/Customer/Analytics/ReachStacker/ReachStackerConsumption";
import ReachStackerReport from "./Containers/Customer/Dashboard/ReachStacker/ReachStackerReport";
import ReachStackerTripReport from "./Containers/Customer/Reports/ReachStacker/ReachStackerTripReport";
import ReachStackerONOFFReport from "./Containers/Customer/Reports/ReachStacker/ReachStackerONOFFReport";
import ReachStackerRunHoursReport from "./Containers/Customer/Reports/ReachStacker/ReachStackerRunHoursReport";
import ReachStackerConsolidatedReport from "./Containers/Customer/Reports/ReachStacker/ReachStackerConsolidatedReport";
import PilingRigDrillingReport from "./Containers/Customer/Reports/PilingRig/PilingRigDrillingReport";
import OEmExcavatorMaintain from "./Containers/OEM/OEmExcavatorMaintain";
import MailConfigurator from "./BatchingPlant/Pages/MailConfigurator";
import OemExcServiceUpload from "./Containers/OEM/OemExcServiceUpload";
import BoomPumpDash2 from "./Containers/Customer/Dashboard/BoomPump/BoomPumpDash2";
import Integration from "./BatchingPlant/Pages/Integration";
import CustomizedProductReport from "./BatchingPlant/Pages/Reports/CustomizedProductReport";
import CustomizedCustomerReport from "./BatchingPlant/Pages/Reports/CustomizedCustomerReport";
import CustomizedGradewiseReport from "./BatchingPlant/Pages/Reports/CustomizedGradewiseReport";
import CustomizedConsumptionReport from "./BatchingPlant/Pages/Reports/CustomizedConsumptionReport";
import CustomizedProductReceipeReport from "./BatchingPlant/Pages/Reports/CustomizedProductReceipeReport";
import SmartTruckKmRunReport from "./Containers/Customer/Reports/SmartTrack/SmartTrackKmRunReport";
import SmartTruckTripReport from "./Containers/Customer/Reports/SmartTrack/SmartTrackTripReport";
import SmartTruckOnOffReport from "./Containers/Customer/Reports/SmartTrack/SmartTrackOnOffReport";
import SmartTruckRunHrsReport from "./Containers/Customer/Reports/SmartTrack/SmartTrackRunHrsReport";
import SmartTruckReport from "./Containers/Customer/Dashboard/SmartTrack/SmartTrackReport";
import BasicTruckReport from "./Containers/Customer/Dashboard/BasicTrack/BasicTrackReport";
import BasicTruckKmRunReport from "./Containers/Customer/Reports/BasicTrack/BasicTrackKmRunReport";
import BasicTruckTripReport from "./Containers/Customer/Reports/BasicTrack/BasicTrackTripReport";
import BasicTruckRunHrsReport from "./Containers/Customer/Reports/BasicTrack/BasicTrackRunHrsReport";
import BasicTruckOnOffReport from "./Containers/Customer/Reports/BasicTrack/BasicTrackOnOffReport";
import SmartTrackRunHrs from "./Containers/Customer/Analytics/SmartTrack/SmarTrackRunHrs";
import OemSlmMaintanance from "./Containers/OEM/OemSlmMaintanance";
import OemConcpumpMaintanance from "./Containers/OEM/OemConcpumpMaintanance";
import BasicTrackRunHrs from "./Containers/Customer/Analytics/BasicTrack/BasicTrackRunHrs";
import BasicTrack from "./Containers/Customer/Dashboard/BasicTrack/BasicTrack";
import BasicTruckRunHrsPumpReport from "./Containers/Customer/Reports/BasicTrack/BasicRunHrsPumpReport";
import StPumpDash2 from "./Containers/Customer/Dashboard/StationaryPump/StPumpDash2";
import ConcPumpConcreteQuantity from "./Containers/Customer/Reports/ConcretePump/ConcPumpQuantityReport";
import StpumpHoursOld from "./Containers/Customer/Analytics/StationaryPump/StpumpHoursOld";
import OemLoginDetails from "./Containers/OEM/OemLoginDetails";
import OemFollowUpCall from "./Containers/OEM/OemFollowUpCall";
import OemSapDetails from "./Containers/OEM/OemSapDetails";
import IotDefectMachines from "./Containers/OEM/IotDefectMachines";
import CustFollowMainPage from "./Containers/OEM/CustomerFollowUp/CustFollowMainPage";

const Login = React.lazy(() => import("./Containers/Login/Login"));

const Maps = React.lazy(() => import("./Containers/Customer/Maps/Maps"));

const Dashboard = React.lazy(() => import("./BatchingPlant/Pages/Dashboard"));
const Alarms = React.lazy(() => import("./BatchingPlant/Pages/Alarms"));
const Production = React.lazy(() => import("./BatchingPlant/Pages/Production"));
const Reports = React.lazy(() => import("./BatchingPlant/Pages/Reports"));
const BatchReportPage = React.lazy(() =>
  import("./BatchingPlant/Pages/Reports/BatchReportPage")
);
const BatchReportBatchwise = React.lazy(() =>
  import("./BatchingPlant/Pages/Reports/BatchReportBatchwisepage")
);

const RecipewiseReport = React.lazy(() =>
  import("./BatchingPlant/Pages/Reports/RecipewiseReport")
);
const GradewiseReport = React.lazy(() =>
  import("./BatchingPlant/Pages/Reports/GradewiseReport")
);
const TruckwiseReport = React.lazy(() =>
  import("./BatchingPlant/Pages/Reports/TruckwiseReport")
);
const BinwiseConsReport = React.lazy(() =>
  import("./BatchingPlant/Pages/Reports/BinwiseConsReport")
);
const ManualConsReport = React.lazy(() =>
  import("./BatchingPlant/Pages/Reports/ManualConsReport")
);
const ProductionReportPage = React.lazy(() =>
  import("./BatchingPlant/Pages/Reports/ProductionReportPage")
);
const ConsumptionReportPage = React.lazy(() =>
  import("./BatchingPlant/Pages/Reports/ConsumptionReportPage")
);
const RecipewiseMatConsRepPage = React.lazy(() =>
  import("./BatchingPlant/Pages/Reports/RecipewiseMatConsRepPage")
);
const CustomerReport = React.lazy(() =>
  import("./BatchingPlant/Pages/Reports/CustomerReport")
);
const Configurator = React.lazy(() =>
  import("./BatchingPlant/Pages/Configurator")
);

const Helps = React.lazy(() => import("./BatchingPlant/Pages/Help"));
const OemDashStatewise = React.lazy(() =>
  import("./Containers/OEM/OemDashStatewise")
);

const OemDashDistwise = React.lazy(() =>
  import("./Containers/OEM/OemDashDistwise")
);

// Weigh Bridge Navigation

const Weighdashboard = React.lazy(() =>
  import("./WeighBridge/Pages/Weighdashboard")
);
const WeighingDetails = React.lazy(() =>
  import("./WeighBridge/Pages/WeighingDetails")
);

const ProductSelection = React.lazy(() =>
  import("./Containers/Customer/Dashboard/ProductSelection")
);
const MachineSelection = React.lazy(() =>
  import("./Containers/Customer/Dashboard/MachineSelection")
);
const AssetSelection = React.lazy(() =>
  import("./Containers/Customer/Dashboard/AssetSelection")
);
const ReportSelection = React.lazy(() =>
  import("./Containers/Customer/Reports/ReportSelection")
);

const ExcavatorDash = React.lazy(() =>
  import("./Containers/Customer/Dashboard/Excavator/ExcavatorDash")
);
const ExcavatorFuel = React.lazy(() =>
  import("./Containers/Customer/Analytics/Excavator/ExcavatorFuel")
);
const ExcavatorHours = React.lazy(() =>
  import("./Containers/Customer/Analytics/Excavator/ExcavatorHours")
);
const ExcavatorTemp = React.lazy(() =>
  import("./Containers/Customer/Analytics/Excavator/ExcavatorTemp")
);

const WheelLoaderDash = React.lazy(() =>
  import("./Containers/Customer/Dashboard/WheelLoader/WheelLoaderDash")
);

const CrawlerCraneDash = React.lazy(() =>
  import("./Containers/Customer/Dashboard/CrawlerCrane/CrawlerCraneDash")
);
const CrawlerCraneFuel = React.lazy(() =>
  import("./Containers/Customer/Analytics/CrawlerCrane/CrawlerCraneFuel")
);
const CrawlerCraneHours = React.lazy(() =>
  import("./Containers/Customer/Analytics/CrawlerCrane/CrawlerCraneHours")
);
const CrawlerCraneTemp = React.lazy(() =>
  import("./Containers/Customer/Analytics/CrawlerCrane/CrawlerCraneTemp")
);

const PilingRigDash = React.lazy(() =>
  import("./Containers/Customer/Dashboard/PilingRig/PilingRigDash")
);
const Help = React.lazy(() => import("./Containers/Customer/Help/Help"));

const StPumpDash = React.lazy(() =>
  import("./Containers/Customer/Dashboard/StationaryPump/StPumpDash")
);
const StPumpFuel = React.lazy(() =>
  import("./Containers/Customer/Analytics/StationaryPump/StpumpFuel")
);
const StPumpHours = React.lazy(() =>
  import("./Containers/Customer/Analytics/StationaryPump/StpumpHours")
);
const StPumpTemp = React.lazy(() =>
  import("./Containers/Customer/Analytics/StationaryPump/StpumpTemp")
);

const BoomPump = React.lazy(() =>
  import("./Containers/Customer/Dashboard/BoomPump/BoomPumpDash")
);

const SLMDash = React.lazy(() =>
  import("./Containers/Customer/Dashboard/SLM/SLMDash")
);

const SmartTrackDash = React.lazy(() =>
  import("./Containers/Customer/Dashboard/SmartTrack/SmartTrackDash")
);

const Maintainance = React.lazy(() =>
  import("./Containers/Customer/Maintainance/Maintainance")
);

const CreateLogin = React.lazy(() =>
  import("./Containers/Customer/Configurator/CreateLogin")
);
const DefineAccess = React.lazy(() =>
  import("./Containers/Customer/Configurator/DefineAccess")
);
const MachineInfo = React.lazy(() =>
  import("./Containers/Customer/Configurator/MachineInfo")
);

// const BaseUrl = "https://customer.schwingcloud.com/";
const BaseUrl = "/";

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <div className="App" style={{ height: "100%" }}>
          <Suspense
            fallback={
              <CircularProgress
                color="neutral"
                thickness={5}
                value={66}
                variant="plain"
                sx={{
                  "--CircularProgress-size": "150px",
                  opacity: 0.6,
                  position: "absolute",
                  top: "40%",
                  left: "45%",
                }}
              >
                Loading
              </CircularProgress>
            }
          >
            <BrowserRouter>
              <Routes suppressNoMatchWarning={true}>
                <Route exact path={`${BaseUrl}`} element={<Login />} />

                <Route path="*" element={<Navigate to="/" replace={true} />} />

                <Route
                  path={`${BaseUrl}OemDashStatewise`}
                  element={
                    <PrivateRoute>
                      <OemDashStatewise notification={false} />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}OemMaintanance`}
                  element={
                    <PrivateRoute>
                      <OemMaintanance notification={false} />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}OemExcavatorMaintanance`}
                  element={
                    <PrivateRoute>
                      <OEmExcavatorMaintain notification={false} />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}OemSlmMaintanance`}
                  element={
                    <PrivateRoute>
                      <OemSlmMaintanance notification={false} />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}OemConcpumpMaintanance`}
                  element={
                    <PrivateRoute>
                      <OemConcpumpMaintanance notification={false} />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}oemExcServiceupdate`}
                  element={
                    <PrivateRoute>
                      <OemExcServiceUpload notification={false} />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}ExcavatorDash`}
                  element={
                    <PrivateRoute>
                      <ExcavatorDash />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}BasicTrackDash`}
                  element={
                    <PrivateRoute>
                      <BasicTrack />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}ProductSelection`}
                  element={
                    <PrivateRoute>
                      <ProductSelection />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}MachineSelection`}
                  element={
                    <PrivateRoute>
                      <MachineSelection />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}BoomPumpDash`}
                  element={
                    <PrivateRoute>
                      <BoomPump />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}BoomPumpDash2`}
                  element={
                    <PrivateRoute>
                      <BoomPumpDash2 />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}BoomConcDash`}
                  element={
                    <PrivateRoute>
                      <BoomConcDash />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}SLMDash`}
                  element={
                    <PrivateRoute>
                      <SLMDash />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}SLMConcDash`}
                  element={
                    <PrivateRoute>
                      <SLMConcDash />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}CrawlerCraneDash`}
                  element={
                    <PrivateRoute>
                      <CrawlerCraneDash />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}PilingRigDash`}
                  element={
                    <PrivateRoute>
                      <PilingRigDash />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}ReachStackerDash`}
                  element={
                    <PrivateRoute>
                      <ReachStackerDash />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}HDDdash`}
                  element={
                    <PrivateRoute>
                      <HDDdash />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}SmartTrackDash`}
                  element={
                    <PrivateRoute>
                      <SmartTrackDash />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}StPumpDash`}
                  element={
                    <PrivateRoute>
                      <StPumpDash />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}StPumpConcDash`}
                  element={
                    <PrivateRoute>
                      <StPumpConcDash />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}StPumpDash2`}
                  element={
                    <PrivateRoute>
                      <StPumpDash2 />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}WheelLoaderDash`}
                  element={
                    <PrivateRoute>
                      <WheelLoaderDash />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}AssetSelection/:make/:list`}
                  element={
                    <PrivateRoute>
                      <AssetSelection />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/StPumpFuel`}
                  element={
                    <PrivateRoute>
                      <StPumpFuel />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/StPumpHours`}
                  element={
                    <PrivateRoute>
                      <StPumpHours />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}Analytics/StPumpHoursOld`}
                  element={
                    <PrivateRoute>
                      <StpumpHoursOld />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/StPumpTemp`}
                  element={
                    <PrivateRoute>
                      <StPumpTemp />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/ExcavatorFuel`}
                  element={
                    <PrivateRoute>
                      <ExcavatorFuel />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/ExcavatorTemp`}
                  element={
                    <PrivateRoute>
                      <ExcavatorTemp />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/ExcavatorHours`}
                  element={
                    <PrivateRoute>
                      <ExcavatorHours />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/CrawlerCraneFuel`}
                  element={
                    <PrivateRoute>
                      <CrawlerCraneFuel />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/CrawlerCraneTemp`}
                  element={
                    <PrivateRoute>
                      <CrawlerCraneTemp />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/CrawlerCraneHours`}
                  element={
                    <PrivateRoute>
                      <CrawlerCraneHours />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}Analytics/SLMFuel`}
                  element={
                    <PrivateRoute>
                      <SLMFuel />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}Analytics/SLMHours`}
                  element={
                    <PrivateRoute>
                      <SLMHours />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}Analytics/SLMTemp`}
                  element={
                    <PrivateRoute>
                      <SLMTemp />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}Analytics/BoompumpFuel`}
                  element={
                    <PrivateRoute>
                      <BoompumpFuel />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}Analytics/ReachStackerFuel`}
                  element={
                    <PrivateRoute>
                      <ReachStackerFuel />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}Analytics/PilingRigFuel`}
                  element={
                    <PrivateRoute>
                      <PilingRigFuel />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}Analytics/PilingRigAlarm`}
                  element={
                    <PrivateRoute>
                      <PilingRigAlarm />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/BoompumpHours`}
                  element={
                    <PrivateRoute>
                      <BoompumpHours />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}Analytics/BoompumpTemp`}
                  element={
                    <PrivateRoute>
                      <BoompumpTemp />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/ReachStackerHours`}
                  element={
                    <PrivateRoute>
                      <ReachStackerHours />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}Analytics/ReachStackerConsumption`}
                  element={
                    <PrivateRoute>
                      <ReachStackerConsumption />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/PilingRigHours`}
                  element={
                    <PrivateRoute>
                      <PilinRigHours />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/SmartTrackRunHrs`}
                  element={
                    <PrivateRoute>
                      <SmartTrackRunHrs />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/BssicTrackRunHrs`}
                  element={
                    <PrivateRoute>
                      <BasicTrackRunHrs />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/PilingRigConsumption`}
                  element={
                    <PrivateRoute>
                      <PilingRigConsumption />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Analytics/WheelLoaderHours`}
                  element={
                    <PrivateRoute>
                      <WheelLoaderHours />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}Analytics/HddRunHrs`}
                  element={
                    <PrivateRoute>
                      <HddRunHrs />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}ReportSelection`}
                  element={
                    <PrivateRoute>
                      <ReportSelection />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Maps`}
                  element={
                    <PrivateRoute>
                      <Maps />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}/Configurator/AssetInformation`}
                  element={
                    <PrivateRoute>
                      <AssetInformation />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}/Configurator/LoginDetails`}
                  element={
                    <PrivateRoute>
                      <LoginDetails />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}help3`}
                  element={
                    <PrivateRoute>
                      <Help />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}oemoverallview`}
                  element={
                    <PrivateRoute>
                      <OemviewTable />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}OemDashDistwise`}
                  element={
                    <PrivateRoute>
                      <OemDashDistwise />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Configurator/CreateLogin`}
                  element={
                    <PrivateRoute>
                      <CreateLogin />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Configurator/DefineAccess`}
                  element={
                    <PrivateRoute>
                      <DefineAccess />
                    </PrivateRoute>
                  }
                />

                <Route
                  path={`${BaseUrl}Configurator/MachineInfo`}
                  element={
                    <PrivateRoute>
                      <MachineInfo />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="BatchingPlant/Dashboard"
                  element={
                    <PrivateRoute>
                      <Dashboard />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="BatchingPlant/Alarms"
                  element={
                    <PrivateRoute>
                      <Alarms />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="BatchingPlant/Production"
                  element={
                    <PrivateRoute>
                      <Production />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/PilingRigAnime"
                  element={
                    <PrivateRoute>
                      <PilingRigAnime />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="BatchingPlant/MailConfig"
                  element={
                    <PrivateRoute>
                      <MailConfigurator />
                    </PrivateRoute>
                  }
                />
                <Route path="BatchingPlant/Reports" element={<Reports />}>
                  <Route index element={<BatchReportPage />} />
                  <Route path="BatchReport" element={<BatchReportPage />} />
                  <Route
                    path="BatchReportBatchwise"
                    element={<BatchReportBatchwise />}
                  />
                  <Route
                    path="ProductionReport"
                    element={<ProductionReportPage />}
                  />
                  <Route
                    path="ConsumptionReport"
                    element={<ConsumptionReportPage />}
                  />
                  <Route
                    path="RecipewiseMatConsReport"
                    element={<RecipewiseMatConsRepPage />}
                  />
                  <Route path="CustomerReport" element={<CustomerReport />} />
                  <Route
                    path="RecipewiseReport"
                    element={<RecipewiseReport />}
                  />
                  <Route path="GradewiseReport" element={<GradewiseReport />} />
                  <Route path="TruckwiseReport" element={<TruckwiseReport />} />
                  <Route
                    path="BinwiseConsReport"
                    element={<BinwiseConsReport />}
                  />
                  <Route
                    path="ManualConsReport"
                    element={<ManualConsReport />}
                  />
                  <Route
                    path="CustomizedProductionReport"
                    element={<CustomizedProductReport />}
                  />
                  <Route
                    path="CustomizedCustomerReport"
                    element={<CustomizedCustomerReport />}
                  />
                  <Route
                    path="CustomizedGradewiseReport"
                    element={<CustomizedGradewiseReport />}
                  />
                  <Route
                    path="CustomizedConsumptionReport"
                    element={<CustomizedConsumptionReport />}
                  />
                  <Route
                    path="CustomizedProductReceipeReport"
                    element={<CustomizedProductReceipeReport />}
                  />

                  <Route
                    path="BatchingPlant/Configurator"
                    element={
                      <PrivateRoute>
                        <Configurator />
                      </PrivateRoute>
                    }
                  />
                  <Route
                    path="BatchingPlant/help"
                    element={
                      <PrivateRoute>
                        <Helps />
                      </PrivateRoute>
                    }
                  />
                  <Route />
                </Route>

                <Route
                  path="BatchingPlant/Integration"
                  element={
                    <PrivateRoute>
                      <Integration />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={`${BaseUrl}Maintainance`}
                  element={
                    <PrivateRoute>
                      <Maintainance />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={"/weighBridge/Weighdashboard"}
                  element={
                    <PrivateRoute>
                      <Weighdashboard />
                    </PrivateRoute>
                  }
                />
                <Route
                  path={"/weighBridge/WeighingDetails"}
                  element={
                    <PrivateRoute>
                      <WeighingDetails />
                    </PrivateRoute>
                  }
                />
                <Route path="/Boompumpreport" element={<BoomPumpReport />}>
                  <Route index element={<BoomKmRunReport />} />
                  <Route path="BoomKmRunReport" element={<BoomKmRunReport />} />
                  <Route
                    path="BoomtripReport"
                    element={<BoomTripReportDetails />}
                  />
                  <Route path="BoomOnOffreport" element={<BoomOnOffReport />} />
                  <Route
                    path="BoomRunHoursReport"
                    element={<BoomRunHoursReport />}
                  />
                  <Route path="BoomFuelReport" element={<BoomFuelReport />} />
                </Route>
                <Route path="/ExcavatorReport" element={<ExcavatorReport />}>
                  <Route index element={<ExcavatorKmRunDetails />} />
                  <Route
                    path="KmRunDetails"
                    element={<ExcavatorKmRunDetails />}
                  />
                  <Route
                    path="ExcTripReport"
                    element={<ExcavatorTripReport />}
                  />
                  <Route
                    path="ExcOnOffReport"
                    element={<ExcavatorOnOffReport />}
                  />
                  <Route
                    path="ExcRunHrsReport"
                    element={<ExcavatorRunHrsReport />}
                  />
                  <Route
                    path="ExcFuelPerReport"
                    element={<ExcavatorFuelPerReport />}
                  />
                </Route>
                <Route path="/SlmReports" element={<SLMReport />}>
                  <Route index element={<SlmBatchreport />} />
                  <Route path="BatchReport1" element={<SlmBatchreport />} />
                  <Route path="KmRunReport" element={<SlmKmRunReport />} />
                  <Route
                    path="ConsumptionReport"
                    element={<SlmConsumptionReport />}
                  />
                  <Route path="TripReport" element={<SlmTripReport />} />
                  <Route path="onOffReport" element={<SlmOnOffReport />} />
                  <Route path="RunHrsReport" element={<SlmRunHrsReport />} />
                  <Route
                    path="ProductionReport"
                    element={<SlmProductionReport />}
                  />
                </Route>
                <Route
                  path="/CrawlerCraneReport"
                  element={<CrawlerCraneReport />}
                >
                  <Route index element={<CrawlerCraneKmRunReport />} />
                  <Route
                    path="CrawlerCraneKmRunReport"
                    element={<CrawlerCraneKmRunReport />}
                  />
                  <Route
                    path="CrawlerCraneFuelReport"
                    element={<CrawlerCraneFuelPerReport />}
                  />
                  <Route
                    path="CrawlerCraneTripReport"
                    element={<CrawlerCraneTripReport />}
                  />
                  <Route
                    path="CrawlerCraneOnOffReport"
                    element={<CrawlerCraneOnOffReport />}
                  />
                  <Route
                    path="CrawlerCraneRunHoursReport"
                    element={<CrawlerCraneRunHrsReport />}
                  />
                </Route>
                <Route path="/PilingRigReport" element={<PilingRigReport />}>
                  <Route index element={<PilingRigKmRunReport />} />
                  <Route
                    path="PilingRigkmRunreport"
                    element={<PilingRigKmRunReport />}
                  />
                  <Route
                    path="PilingRigTripReport"
                    element={<PilingRigTripReport />}
                  />
                  <Route
                    path="PilingRigOnOffReport"
                    element={<PilingRigOnOffReport />}
                  />
                  <Route
                    path="PilingRigRunHoursReport"
                    element={<PilingRigRunHrsReport />}
                  />
                  <Route
                    path="PilingRigFuelPerformanceReport"
                    element={<PilingRigFuelPerformanceReport />}
                  />
                  <Route
                    path="PilingRigDrillingReport"
                    element={<PilingRigDrillingReport />}
                  />
                </Route>

                <Route
                  path="/WheelLoaderReport"
                  element={<WheelLoaderReport />}
                >
                  <Route index element={<WheelLoaderKmRunReport />} />
                  <Route
                    path="WheelLoaderKmRunReport"
                    element={<WheelLoaderKmRunReport />}
                  />
                  <Route
                    path="WheelLoaderTripReport"
                    element={<WheelLoaderTripReport />}
                  />
                  <Route
                    path="WheelLoaderOnOffReport"
                    element={<WheelLoaderOnOffReport />}
                  />
                  <Route
                    path="WheelLoaderRunHrsReport"
                    element={<WheelLoaderRunHrsReport />}
                  />
                </Route>
                <Route path="/ConcPumpReport" element={<ConcPumpReports />}>
                  <Route index element={<ConcPumpKmRunReport />} />
                  <Route
                    path="ConcPumpKmRunReport"
                    element={<ConcPumpKmRunReport />}
                  />
                  <Route
                    path="ConcPumpTripReport"
                    element={<ConcPumpTripReport />}
                  />
                  <Route
                    path="ConcPumpOnOffReport"
                    element={<ConcPumpONOFFReport />}
                  />
                  <Route
                    path="ConcPumpRunHrsReport"
                    element={<ConcPumpRunHoursReport />}
                  />
                  <Route
                    path="ConcreteQuantityReport"
                    element={<ConcPumpConcreteQuantity />}
                  />
                </Route>
                <Route
                  path="/ReachStackerReport"
                  element={<ReachStackerReport />}
                >
                  <Route index element={<ReachStackerTripReport />} />
                  <Route
                    path="ReachStackerTripReport"
                    element={<ReachStackerTripReport />}
                  />
                  <Route
                    path="ReachStackerONOFFReport"
                    element={<ReachStackerONOFFReport />}
                  />
                  <Route
                    path="ReachStackerRunHoursReport"
                    element={<ReachStackerRunHoursReport />}
                  />
                  <Route
                    path="ReachStackerConsolidatedReport"
                    element={<ReachStackerConsolidatedReport />}
                  />
                </Route>
                <Route path="/SmartTruckReport" element={<SmartTruckReport />}>
                  <Route index element={<SmartTruckKmRunReport />} />
                  {/* <Route index element={<SmartTruckBatchReport />} /> */}
                  {/* <Route
                    path="SmartBatchReport1"
                    element={<SmartTruckBatchReport />}
                  /> */}
                  {/* <Route
                    path="SmartConsumptionReport"
                    element={<SmartTruckConsumptionReport />}
                  /> */}

                  {/* <Route
                    path="SmartProductionReport"
                    element={<SmartTruckProductionReport />}
                  /> */}
                  <Route
                    path="SmartKmRunReport"
                    element={<SmartTruckKmRunReport />}
                  />

                  <Route
                    path="SmartTripReport"
                    element={<SmartTruckTripReport />}
                  />
                  <Route
                    path="SmartonOffReport"
                    element={<SmartTruckOnOffReport />}
                  />
                  <Route
                    path="SmartRunHrsReport"
                    element={<SmartTruckRunHrsReport />}
                  />
                </Route>
                <Route path="/BasicTruckReport" element={<BasicTruckReport />}>
                  <Route index element={<BasicTruckKmRunReport />} />
                  {/* <Route index element={<SmartTruckBatchReport />} /> */}
                  {/* <Route
                    path="SmartBatchReport1"
                    element={<SmartTruckBatchReport />}
                  /> */}
                  {/* <Route
                    path="SmartConsumptionReport"
                    element={<SmartTruckConsumptionReport />}
                  /> */}

                  {/* <Route
                    path="SmartProductionReport"
                    element={<SmartTruckProductionReport />}
                  /> */}
                  <Route
                    path="BasicKmRunReport"
                    element={<BasicTruckKmRunReport />}
                  />

                  <Route
                    path="BasicTripReport"
                    element={<BasicTruckTripReport />}
                  />
                  <Route
                    path="BasiconOffReport"
                    element={<BasicTruckOnOffReport />}
                  />
                  <Route
                    path="BasicRunHrsReport"
                    element={<BasicTruckRunHrsReport />}
                  />
                  <Route
                    path="BasicRunHrsPumpReport"
                    element={<BasicTruckRunHrsPumpReport />}
                  />
                </Route>
                <Route path="/OemLoginDetails" element={<OemLoginDetails />} />
                <Route path="/followUp" element={<OemFollowUpCall />} />
                <Route path="/OemSapdetails" element={<OemSapDetails />} />
                <Route
                  path="/iotDefectmachines"
                  element={<IotDefectMachines />}
                />
                <Route
                  path="/custfollowmainpage"
                  element={<CustFollowMainPage />}
                />
              </Routes>
            </BrowserRouter>
          </Suspense>
        </div>
      </PersistGate>
    </Provider>
  );
}

export default App;
