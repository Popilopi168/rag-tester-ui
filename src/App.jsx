// src/App.jsx
import React from 'react';
import './App.css';
import MobileShell from './components/MobileShell';
import Header from './components/Header';
import ModePicker from './components/ModePicker';
import ChatThread from './components/ChatThread';
import MessageBubble from './components/MessageBubble';
import FilterForm from './components/FilterForm';
import { useMode, MODES } from './hooks/useMode';
import { useChatMessages } from './hooks/useChatMessages';
import { useFilters } from './hooks/useFilters';
import { useSubmit } from './hooks/useSubmit';

import { getExampleQueries } from './api';

function App() {
  const { mode, setMode, resetMode } = useMode();
  const { messages, appendUserMessage, appendAssistantMessage, clearMessages } = useChatMessages();
  const filters = useFilters();
  const { submit, isSubmitting, error } = useSubmit();

  const validation = filters.getValidation(mode);
  const canSend = (mode === MODES.RAG || mode === MODES.RETRIEVE || mode === MODES.DISCOVER) && validation.isValid;

  const handleSelectMode = async (m) => {
    if (m === 'EXIT') {
      clearMessages();
      resetMode();
      return;
    }
    if (m === MODES.EXAMPLES) {
      const examples = await getExampleQueries();
      appendAssistantMessage(examples.data.example_queries);
    }
    setMode(m);
  };

  const handleSend = async () => {
    if (!canSend) return;
    const summary = [];
    if (mode === MODES.RAG || mode === MODES.RETRIEVE) summary.push(`Query: ${filters.query}`);
    summary.push(`HoursBack: ${filters.hoursBack}`);
    if (filters.tagsArray?.length) summary.push(`Tags: ${filters.tagsArray.join(', ')}`);
    appendUserMessage(summary.join(' | '));
    try {
      const content = await submit(mode, {
        query: filters.query,
        hoursBack: filters.hoursBack,
        tagsArray: filters.tagsArray,
      });
      appendAssistantMessage(content);
    } catch (_) {
      // error is handled via hook; also surfaced below
    }
  };

  const titleMap = {
    [MODES.NONE]: 'Choose a Mode',
    [MODES.RAG]: 'RAG Search',
    [MODES.RETRIEVE]: 'Document Retrieval',
    [MODES.EXAMPLES]: 'Example Queries',
    [MODES.DISCOVER]: 'Discover Tags',
  };

  return (
    <MobileShell>
      <Header title={titleMap[mode]} onBack={() => setMode(MODES.NONE)} canGoBack={mode !== MODES.NONE} />

      <ChatThread messages={messages} />

      {/* Move mode picker below chat so it's easy to access after a query */}
      {mode === MODES.NONE && !isSubmitting && (
        <ModePicker onSelect={handleSelectMode} />
      )}

      {error && (
        <div className="error-banner">{error}</div>
      )}

      {/* FilterForm is now sticky at bottom and acts as input */}
      {mode !== MODES.NONE && mode !== MODES.EXAMPLES && (
        <FilterForm
          mode={mode}
          query={filters.query}
          setQuery={filters.setQuery}
          hoursBack={filters.hoursBack}
          setHoursBack={filters.setHoursBack}
          tagsInput={filters.tagsInput}
          setTagsInput={filters.setTagsInput}
          validation={validation}
          onSubmit={handleSend}
          canSubmit={canSend}
          isSubmitting={isSubmitting}
          className="filter-form-bottom"
        />
      )}
    </MobileShell>
  );
}

export default App;