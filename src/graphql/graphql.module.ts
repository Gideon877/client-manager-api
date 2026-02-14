import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';

@Module({
    imports: [
        GraphQLModule.forRoot<ApolloDriverConfig>({
            driver: ApolloDriver,
            autoSchemaFile: true,
            playground: process.env.NODE_ENV !== 'production',
            graphiql: true,
            context: ({ req, res, connectionParams, extra }) => {
                // For HTTP requests, use req.headers
                if (req) {
                    return { req, headers: req.headers };
                }
                // For WebSocket connections, check if connectionParams exists
                if (connectionParams && connectionParams.headers) {
                    return { headers: connectionParams.headers };
                }
                // Return a default context if headers are not available
                return {};
            },
            sortSchema: true,
            buildSchemaOptions: {
                numberScalarMode: 'integer',
            },
            subscriptions: {
                'graphql-ws': true,
            },
        }),
    ],
})
export class GraphqlModule { }