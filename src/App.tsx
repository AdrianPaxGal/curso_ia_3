import { AppLayout } from './components/AppLayout';
import { TaskDashboard } from './components/TaskDashboard';
import { TopAppBar } from './components/TopAppBar';

// App composes the single-screen MVP shell.
function App() {
  return (
    <AppLayout header={<TopAppBar />}>
      <TaskDashboard />
    </AppLayout>
  );
}

export default App;
