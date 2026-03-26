import { createApi } from '@reduxjs/toolkit/query/react';
import { request, gql } from 'graphql-request';
import { Form, CreateFormInput, SubmitResponseInput, FormResponse } from '../shared/types';

const baseUrl = 'http://localhost:4000/';

interface GqlBaseQueryArgs {
  body: string;
  variables?: Record<string, unknown>;
}

const gqlBaseQuery = async ({ body, variables }: GqlBaseQueryArgs) => {
  try {
    const result = await request(baseUrl, body, variables);
    return { data: result }; 
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return { error: { status: 500, data: errorMessage } };
  }
};

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: gqlBaseQuery,
  tagTypes: ['Form', 'Response'],
  endpoints: (builder) => ({
    
    getForms: builder.query<{ forms: Form[] }, void>({
      query: () => ({
        body: gql`
          query GetForms {
            forms {
              id
              title
              description
              questions { id, type, label, options }
            }
          }
        `,
      }),
      providesTags: ['Form'],
    }),

    getResponses: builder.query<FormResponse[], string>({
      query: (formId) => ({
        body: gql`
          query GetResponses($formId: ID!) {
            responses(formId: $formId) {
              id
              formId
              answers {
                questionId
                value
              }
            }
          }
        `,
        variables: { formId },
      }),
      transformResponse: (response: { responses: FormResponse[] }) => response.responses,
      providesTags: ['Response'],
    }),

    createForm: builder.mutation<Form, CreateFormInput>({
      query: (newForm) => ({
        body: gql`
          mutation CreateForm($title: String!, $description: String, $questions: [QuestionInput]) {
            createForm(title: $title, description: $description, questions: $questions) {
              id
              title
            }
          }
        `,
        variables: { ...newForm },
      }),
      invalidatesTags: ['Form'],
    }),

    deleteForm: builder.mutation<string, string>({
      query: (id) => ({
        body: gql`
          mutation DeleteForm($id: ID!) {
            deleteForm(id: $id)
          }
        `,
        variables: { id },
      }),
      invalidatesTags: ['Form'],
    }),

    submitResponse: builder.mutation<{ id: string }, SubmitResponseInput>({
      query: (payload) => ({
        body: gql`
          mutation SubmitResponse($formId: ID!, $answers: [AnswerInput]) {
            submitResponse(formId: $formId, answers: $answers) { 
              id 
            }
          }
        `,
        variables: { ...payload },
      }),
      invalidatesTags: ['Response'],
    }),
  }),
});

export const { 
  useGetFormsQuery, 
  useCreateFormMutation, 
  useSubmitResponseMutation, 
  useDeleteFormMutation,
  useGetResponsesQuery
} = apiSlice;