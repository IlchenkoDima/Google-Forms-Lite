import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { v4 as uuidv4 } from 'uuid';
import { Form, FormResponse, CreateFormInput, SubmitResponseInput } from '../client/src/shared/types';

const typeDefs = `#graphql
  enum QuestionType { TEXT MULTIPLE_CHOICE CHECKBOX DATE }

  input QuestionInput { 
    type: QuestionType!
    label: String!
    options: [String] 
  }

  input AnswerInput {
    questionId: ID!
    value: String!
  }

  type Question { 
    id: ID!
    type: QuestionType!
    label: String!
    options: [String] 
  }

  type Form { 
    id: ID!
    title: String!
    description: String
    questions: [Question] 
  }

  type Response {
    id: ID!
    formId: ID!
    answers: [Answer]
  }

  type Answer {
    questionId: ID!
    value: String!
  }

  type Query {
    forms: [Form]
    form(id: ID!): Form
    responses(formId: ID!): [Response]
  }

  type Mutation {
    createForm(title: String!, description: String, questions: [QuestionInput]): Form
    deleteForm(id: ID!): ID
    submitResponse(formId: ID!, answers: [AnswerInput]): Response
  }
`;

let forms: Form[] = [];
let responses: FormResponse[] = [];

const resolvers = {
  Query: {
    forms: (): Form[] => forms,
    form: (_: unknown, { id }: { id: string }): Form | undefined => 
      forms.find((f) => f.id === id),
    responses: (_: unknown, { formId }: { formId: string }): FormResponse[] => {
      return responses.filter((r) => r.formId === formId);
    },
  },
  Mutation: {
    createForm: (_: unknown, args: CreateFormInput): Form => {
      const newForm: Form = {
        id: uuidv4(),
        title: args.title,
        description: args.description || '',
        questions: args.questions.map((q) => ({
          ...q,
          id: uuidv4(),
        })),
      };
      forms.push(newForm);
      return newForm;
    },
    
    deleteForm: (_: unknown, { id }: { id: string }): string | null => {
      const index = forms.findIndex(f => f.id === id);
      if (index !== -1) {
        forms.splice(index, 1);
        return id;
      }
      return null;
    },

    submitResponse: (_: unknown, args: SubmitResponseInput): FormResponse => {
      const newResponse: FormResponse = {
        id: uuidv4(),
        formId: args.formId,
        answers: args.answers,
      };
      responses.push(newResponse);
      return newResponse;
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const start = async () => {
  const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
  });
  console.log(`🚀 Сервер запущено на: ${url}`);
};

start();