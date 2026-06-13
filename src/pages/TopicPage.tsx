import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, CheckCircle2, Circle } from "lucide-react";
import { topics } from "@/lib/topics";
import { CodeBlock } from "@/components/CodeBlock";
import { InteractivePlayground } from "@/components/InteractivePlayground";
import { useProgress } from "@/hooks/useProgress";

// Import topic content components
import { TemplateLiteralsContent } from "@/topics/js-basics/TemplateLiterals";
import { VarLetConstContent } from "@/topics/js-basics/VarLetConst";
import { HoistingContent } from "@/topics/js-basics/Hoisting";
import { WhatIsJavaScriptContent } from "@/topics/js-basics/WhatIsJavaScript";
import { DataTypesContent } from "@/topics/js-basics/DataTypes";
import { ArraysBasicsContent } from "@/topics/js-basics/ArraysBasics";
import { EqualityOperatorsContent } from "@/topics/js-basics/EqualityOperators";
import { NullUndefinedContent } from "@/topics/js-basics/NullUndefined";
import { TypeofOperatorContent } from "@/topics/js-basics/TypeofOperator";
import { IsNaNFunctionContent } from "@/topics/js-basics/IsNaNFunction";
import { ArrayMethodsContent } from "@/topics/js-intermediate/ArrayMethods";
import { ClosuresContent } from "@/topics/js-intermediate/Closures";
import { PromisesContent } from "@/topics/js-intermediate/Promises";
import { CallApplyBindContent } from "@/topics/js-intermediate/CallApplyBind";
import { EventBubblingContent } from "@/topics/js-intermediate/EventBubbling";
import { HigherOrderFunctionsContent } from "@/topics/js-intermediate/HigherOrderFunctions";
import { IIFEContent } from "@/topics/js-intermediate/IIFE";
import { SetTimeoutSetIntervalContent } from "@/topics/js-intermediate/SetTimeoutSetInterval";
import { EventDelegationContent } from "@/topics/js-intermediate/EventDelegation";
import { EventLoopContent } from "@/topics/js-advanced/EventLoop";
import { CurryingContent } from "@/topics/js-advanced/Currying";
import { GeneratorsContent } from "@/topics/js-advanced/Generators";
import { WeakMapWeakSetContent } from "@/topics/js-advanced/WeakMapWeakSet";
import { MemoryManagementContent } from "@/topics/js-advanced/MemoryManagement";
import { ShallowDeepCopyContent } from "@/topics/js-advanced/ShallowDeepCopy";
import { StrictModeContent } from "@/topics/js-advanced/StrictMode";
import { ObserverPatternContent } from "@/topics/js-advanced/ObserverPattern";
import { WhatIsReactContent } from "@/topics/react-fundamentals/WhatIsReact";
import { JSXvsHTMLContent } from "@/topics/react-fundamentals/JSXvsHTML";
import { PropsVsStateContent } from "@/topics/react-fundamentals/PropsVsState";
import { ListKeysContent } from "@/topics/react-fundamentals/ListKeys";
import { VirtualDOMContent } from "@/topics/react-intermediate/VirtualDOM";
import { UseStateHookContent } from "@/topics/react-intermediate/UseStateHook";
import { UseEffectHookContent } from "@/topics/react-intermediate/UseEffectHook";
import { PropsDrillingContent } from "@/topics/react-intermediate/PropsDrilling";
import { ContextAPIContent } from "@/topics/react-advanced/ContextAPI";
import { HOCsContent } from "@/topics/react-advanced/HOCs";
import { ReconciliationContent } from "@/topics/react-advanced/Reconciliation";
import { PortalsContent } from "@/topics/react-advanced/Portals";
import { ReverseArrayContent } from "@/topics/arrays-algorithms/ReverseArray";
import { FindMaxMinContent } from "@/topics/arrays-algorithms/FindMaxMin";
import { RemoveDuplicatesContent } from "@/topics/arrays-algorithms/RemoveDuplicates";
import { FlattenArrayContent } from "@/topics/arrays-algorithms/FlattenArray";
import { ElementFrequencyContent } from "@/topics/arrays-algorithms/ElementFrequency";
import { SortArrayContent } from "@/topics/arrays-algorithms/SortArray";
import { ArraySumContent } from "@/topics/arrays-algorithms/ArraySum";
import { FilterEvenOddContent } from "@/topics/arrays-algorithms/FilterEvenOdd";
import { WhatIsOOPContent } from "@/topics/oop/WhatIsOOP";
import { ClassesObjectsContent } from "@/topics/oop/ClassesObjects";
import { InheritanceContent } from "@/topics/oop/Inheritance";
import { PolymorphismContent } from "@/topics/oop/Polymorphism";
import { EncapsulationContent } from "@/topics/oop/Encapsulation";
import { AbstractionContent } from "@/topics/oop/Abstraction";
import { SPAContent } from "@/topics/react-fundamentals/SPA";
import { FunctionVsClassContent } from "@/topics/react-fundamentals/FunctionVsClass";
import { StatelessStatefulContent } from "@/topics/react-fundamentals/StatelessStateful";
import { ControlledUncontrolledContent } from "@/topics/react-fundamentals/ControlledUncontrolled";
import { ReactFragmentsContent } from "@/topics/react-fundamentals/ReactFragments";
import { LifecycleMethodsContent } from "@/topics/react-intermediate/LifecycleMethods";
import { ReactRouterNavigationContent } from "@/topics/react-intermediate/ReactRouterNavigation";
import { ReactStrictModeContent } from "@/topics/react-advanced/ReactStrictMode";
import { CustomHooksContent } from "@/topics/react-hooks/CustomHooks";
import { UseCallbackContent } from "@/topics/react-hooks/UseCallback";
import { UseMemoContent } from "@/topics/react-hooks/UseMemo";
import { UseRefContent } from "@/topics/react-hooks/UseRef";
import { CodeSplittingContent } from "@/topics/react-hooks/CodeSplitting";
import { SuspenseContent } from "@/topics/react-hooks/Suspense";
import { HooksVsClassesContent } from "@/topics/react-hooks/HooksVsClasses";
import { WhatIsAuthenticationContent } from "@/topics/authentication/WhatIsAuthentication";
import { AuthenticationVsAuthorizationContent } from "@/topics/authentication/AuthenticationVsAuthorization";
import { TypesOfAuthenticationContent } from "@/topics/authentication/TypesOfAuthentication";
import { WhatIsJWTContent } from "@/topics/authentication/WhatIsJWT";
import { PasswordHashingContent } from "@/topics/authentication/PasswordHashing";
import { BcryptContent } from "@/topics/authentication/Bcrypt";
import { HashingVsEncryptionContent } from "@/topics/authentication/HashingVsEncryption";
import { AuthMiddlewareContent } from "@/topics/authentication/AuthMiddleware";
import { RefreshTokensContent } from "@/topics/authentication/RefreshTokens";
import { HttpOnlyCookiesContent } from "@/topics/authentication/HttpOnlyCookies";
import { WhatIsRestAPIContent } from "@/topics/rest-api/WhatIsRestAPI";
import { HttpMethodsContent } from "@/topics/rest-api/HttpMethods";
import { PutVsPatchContent } from "@/topics/rest-api/PutVsPatch";
import { StatusCodesContent } from "@/topics/rest-api/StatusCodes";
import { CrudOperationsContent } from "@/topics/rest-api/CrudOperations";
import { ApiMiddlewareContent } from "@/topics/rest-api/ApiMiddleware";
import { CorsContent } from "@/topics/rest-api/Cors";
import { HeadersBodyContent } from "@/topics/rest-api/HeadersBody";
import { SqlVsNosqlContent } from "@/topics/database/SqlVsNosql";
import { IndexingContent } from "@/topics/database/Indexing";
import { PrimaryKeyContent } from "@/topics/database/PrimaryKey";
import { ForeignKeyContent } from "@/topics/database/ForeignKey";
import { AcidContent } from "@/topics/database/Acid";
import { SchemaContent } from "@/topics/database/Schema";
import { OrmContent } from "@/topics/database/Orm";
import { AggregationContent } from "@/topics/database/Aggregation";
import { WhatIsPostgresContent } from "@/topics/database/WhatIsPostgres";
import { WhatIsSupabaseContent } from "@/topics/database/WhatIsSupabase";
import { TriggersAndFunctionsContent } from "@/topics/database/TriggersAndFunctions";
import { JoinsContent } from "@/topics/database/Joins";
import { NormalizationContent } from "@/topics/database/Normalization";
import { WhatIsAgileContent } from "@/topics/software-methodologies/WhatIsAgile";
import { ScrumFrameworkContent } from "@/topics/software-methodologies/ScrumFramework";
import { AgileVsWaterfallContent } from "@/topics/software-methodologies/AgileVsWaterfall";

const topicContentMap: Record<string, () => JSX.Element> = {
  "template-literals": TemplateLiteralsContent,
  "var-let-const": VarLetConstContent,
  "hoisting": HoistingContent,
  "what-is-javascript": WhatIsJavaScriptContent,
  "data-types": DataTypesContent,
  "arrays-basics": ArraysBasicsContent,
  "equality-operators": EqualityOperatorsContent,
  "null-undefined": NullUndefinedContent,
  "typeof-operator": TypeofOperatorContent,
  "isnan-function": IsNaNFunctionContent,
  "array-methods": ArrayMethodsContent,
  "closures": ClosuresContent,
  "promises": PromisesContent,
  "call-apply-bind": CallApplyBindContent,
  "event-bubbling": EventBubblingContent,
  "higher-order-functions": HigherOrderFunctionsContent,
  "iife": IIFEContent,
  "settimeout-setinterval": SetTimeoutSetIntervalContent,
  "event-delegation": EventDelegationContent,
  "event-loop": EventLoopContent,
  "currying": CurryingContent,
  "generators": GeneratorsContent,
  "weakmap-weakset": WeakMapWeakSetContent,
  "memory-management": MemoryManagementContent,
  "shallow-deep-copy": ShallowDeepCopyContent,
  "strict-mode": StrictModeContent,
  "observer-pattern": ObserverPatternContent,
  "what-is-react": WhatIsReactContent,
  "jsx-vs-html": JSXvsHTMLContent,
  "props-vs-state": PropsVsStateContent,
  "list-keys": ListKeysContent,
  "virtual-dom": VirtualDOMContent,
  "usestate-hook": UseStateHookContent,
  "useeffect-hook": UseEffectHookContent,
  "props-drilling": PropsDrillingContent,
  "context-api": ContextAPIContent,
  "hocs": HOCsContent,
  "reconciliation": ReconciliationContent,
  "portals": PortalsContent,
  "reverse-array": ReverseArrayContent,
  "find-max-min": FindMaxMinContent,
  "remove-duplicates": RemoveDuplicatesContent,
  "flatten-array": FlattenArrayContent,
  "element-frequency": ElementFrequencyContent,
  "sort-array": SortArrayContent,
  "array-sum": ArraySumContent,
  "filter-even-odd": FilterEvenOddContent,
  "what-is-oop": WhatIsOOPContent,
  "classes-objects": ClassesObjectsContent,
  "inheritance": InheritanceContent,
  "polymorphism": PolymorphismContent,
  "encapsulation": EncapsulationContent,
  "abstraction": AbstractionContent,
  "what-is-spa": SPAContent,
  "function-vs-class": FunctionVsClassContent,
  "stateless-stateful": StatelessStatefulContent,
  "controlled-uncontrolled": ControlledUncontrolledContent,
  "react-fragments": ReactFragmentsContent,
  "lifecycle-methods": LifecycleMethodsContent,
  "react-router": ReactRouterNavigationContent,
  "react-strict-mode": ReactStrictModeContent,
  "custom-hooks": CustomHooksContent,
  "usecallback": UseCallbackContent,
  "usememo": UseMemoContent,
  "useref": UseRefContent,
  "code-splitting": CodeSplittingContent,
  "suspense": SuspenseContent,
  "hooks-vs-classes": HooksVsClassesContent,
  "what-is-authentication": WhatIsAuthenticationContent,
  "authentication-vs-authorization": AuthenticationVsAuthorizationContent,
  "types-of-authentication": TypesOfAuthenticationContent,
  "what-is-jwt": WhatIsJWTContent,
  "password-hashing": PasswordHashingContent,
  "bcrypt": BcryptContent,
  "hashing-vs-encryption": HashingVsEncryptionContent,
  "auth-middleware": AuthMiddlewareContent,
  "refresh-tokens": RefreshTokensContent,
  "httponly-cookies": HttpOnlyCookiesContent,
  "what-is-rest-api": WhatIsRestAPIContent,
  "http-methods": HttpMethodsContent,
  "put-vs-patch": PutVsPatchContent,
  "status-codes": StatusCodesContent,
  "crud-operations": CrudOperationsContent,
  "api-middleware": ApiMiddlewareContent,
  "cors": CorsContent,
  "headers-body": HeadersBodyContent,
  "sql-vs-nosql": SqlVsNosqlContent,
  "indexing": IndexingContent,
  "primary-key": PrimaryKeyContent,
  "foreign-key": ForeignKeyContent,
  "acid": AcidContent,
  "schema": SchemaContent,
  "orm": OrmContent,
  "aggregation": AggregationContent,
  "what-is-postgres": WhatIsPostgresContent,
  "what-is-supabase": WhatIsSupabaseContent,
  "triggers-functions": TriggersAndFunctionsContent,
  "joins": JoinsContent,
  "normalization": NormalizationContent,
  "what-is-agile": WhatIsAgileContent,
  "scrum-framework": ScrumFrameworkContent,
  "agile-vs-waterfall": AgileVsWaterfallContent,
};

const TopicPage = () => {
  const { topicId } = useParams();
  const topic = topics.find(t => t.id === topicId);
  const { isCompleted, markComplete, markIncomplete, user } = useProgress();

  // Get topics in the same category for navigation
  const categoryTopics = topics.filter(t => t.category === topic?.category);
  const currentIndex = categoryTopics.findIndex(t => t.id === topicId);
  const prevTopic = currentIndex > 0 ? categoryTopics[currentIndex - 1] : null;
  const nextTopic = currentIndex < categoryTopics.length - 1 ? categoryTopics[currentIndex + 1] : null;

  if (!topic) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container-custom py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Topic not found</h1>
          <Button asChild>
            <Link to="/">Return Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  const ContentComponent = topicContentMap[topic.id];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container-custom py-12 max-w-4xl">
        <Button variant="ghost" asChild className="mb-6">
          <Link to={`/category/${topic.category}`} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Topics
          </Link>
        </Button>

        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold">{topic.title}</h1>
            <p className="text-lg text-muted-foreground">{topic.description}</p>
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none">
            {ContentComponent ? (
              <ContentComponent />
            ) : (
              <div className="space-y-6">
                <div className="bg-card border border-border rounded-lg p-6">
                  <h2 className="text-xl font-semibold mb-4">About this topic</h2>
                  <p className="text-muted-foreground">
                    Content for this topic is being prepared. Check back soon for detailed explanations,
                    code examples, and interactive exercises.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Mark Complete Button */}
          {user && (
            <div className="pt-8 border-t border-border mt-8">
              <Button
                variant={isCompleted(topic.id) ? "default" : "outline"}
                size="lg"
                onClick={() => {
                  if (isCompleted(topic.id)) {
                    markIncomplete(topic.id);
                  } else {
                    markComplete(topic.id);
                  }
                }}
                className="flex items-center gap-2 w-full sm:w-auto"
              >
                {isCompleted(topic.id) ? (
                  <>
                    <CheckCircle2 className="h-5 w-5" />
                    Completed
                  </>
                ) : (
                  <>
                    <Circle className="h-5 w-5" />
                    Mark Complete
                  </>
                )}
              </Button>
            </div>
          )}

          {/* Previous/Next Navigation */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 pt-6">
            {prevTopic ? (
              <Button variant="outline" asChild className="flex-1 sm:flex-none">
                <Link to={prevTopic.route} className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  <span className="truncate">{prevTopic.title}</span>
                </Link>
              </Button>
            ) : (
              <div />
            )}
            {nextTopic ? (
              <Button variant="outline" asChild className="flex-1 sm:flex-none">
                <Link to={nextTopic.route} className="flex items-center gap-2">
                  <span className="truncate">{nextTopic.title}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopicPage;
