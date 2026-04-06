/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DLP from './pages/DLP';
import IAM from './pages/IAM';
import ZTNA from './pages/ZTNA';
import Endpoint from './pages/Endpoint';
import Dynamic from './pages/Dynamic';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dlp" element={<DLP />} />
        <Route path="/iam" element={<IAM />} />
        <Route path="/ztna" element={<ZTNA />} />
        <Route path="/endpoint" element={<Endpoint />} />
        <Route path="/dynamic" element={<Dynamic />} />
      </Routes>
    </Router>
  );
}
