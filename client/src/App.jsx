import { BrowserRouter } from 'react-router'
import './App.scss'
import Content from './components/Content/Content'
import Header from './components/Header/Header'

import { ConfigProvider, theme } from 'antd';

function App() {
  return (
    <>
      <ConfigProvider theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: 'tomato',
        },
        components: {
          Button: {
            defaultHoverColor: 'colorPrimary',
          }
        },
      }}>
        <BrowserRouter>
          <Header />
          <Content />
        </BrowserRouter>
      </ConfigProvider>
    </>
  )
}

export default App
