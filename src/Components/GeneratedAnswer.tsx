import React, {useEffect, useState, useContext} from 'react';

import {
  buildGeneratedAnswer,
  GeneratedAnswerWithFollowUps,
} from '@coveo/headless';

import EngineContext from '../common/engineContext';

import {
  Box,
  Typography,
  Button,
  CircularProgress,
} from '@mui/material';

const GeneratedAnswer: React.FC = () => {
  const engine = useContext(EngineContext)!;

  const [controller, setController] =
    useState<GeneratedAnswerWithFollowUps | null>(null);

  const [state, setState] = useState<any>(null);

  useEffect(() => {
    if (!engine) return;

    const generatedAnswer =
      buildGeneratedAnswer(engine, {
        fieldsToIncludeInCitations: ['title', 'uri', 'body'],
        initialState: {
          expanded: true,
          isVisible: true,
        },
      }) as GeneratedAnswerWithFollowUps;

    setController(generatedAnswer);
    setState(generatedAnswer.state);

    const unsubscribe = generatedAnswer.subscribe(() => {
      setState({...generatedAnswer.state});
    });

    return unsubscribe;
  }, [engine]);

  if (!controller || !state || !state.isVisible) {
    return null;
  }
  console.log(state)
  return (
    <Box my={3} p={3} border="1px solid #ddd" borderRadius="8px">
      {state.isLoading && (
        <Box display="flex" alignItems="center">
          <CircularProgress size={20} />
          <Typography ml={2}>
            Generating answer...
          </Typography>
        </Box>
      )}

      {state.answer && (
        <>
          <Typography variant="h6" gutterBottom>
            AI Generated Answer
          </Typography>

          <Typography
            variant="body1"
            dangerouslySetInnerHTML={{
              __html: state.answer,
            }}
          />

          <Box mt={2}>
            <Button
              size="small"
              onClick={() =>
                state.expanded
                  ? controller.collapse()
                  : controller.expand()
              }
            >
              {state.expanded ? 'Collapse' : 'Expand'}
            </Button>

            <Button
              size="small"
              onClick={() => controller.like()}
            >
              👍 Like
            </Button>

            <Button
              size="small"
              onClick={() => controller.dislike()}
            >
              👎 Dislike
            </Button>

            <Button
              size="small"
              onClick={() => controller.retry()}
            >
              Retry
            </Button>
          </Box>

          {state.answerId && (
            <Typography
              variant="caption"
              display="block"
              mt={2}
            >
              Answer ID: {state.answerId}
            </Typography>
          )}
        </>
      )}

      {state.cannotAnswer && (
        <Typography>
          No generated answer available for this query.
        </Typography>
      )}

      {state.error && (
        <Typography color="error">
          {state.error.message ||
            'Error generating answer'}
        </Typography>
      )}
    </Box>
  );
};


export default GeneratedAnswer;