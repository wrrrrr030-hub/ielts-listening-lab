// Stateless registry; routes and actions are registered by their feature owners.
function createFeatureRegistry(){
 const routes=new Map(),actions=new Map(),before=[],after=[];
 const unique=(map,name,fn)=>{if(map.has(name))throw Error('Duplicate registration: '+name);if(typeof fn!=='function')throw TypeError(name);map.set(name,fn)};
 return Object.freeze({
  route(name,fn){unique(routes,name,fn)}, action(name,fn){unique(actions,name,fn)},
  render(name,route){return routes.has(name)?routes.get(name)(route):undefined},
  dispatch(name,id){return actions.get(name)?.(id)},
  before(fn){before.push(fn)},after(fn){after.push(fn)},
  runBefore(route){before.forEach(fn=>fn(route))},runAfter(route){after.forEach(fn=>fn(route))},
  routeNames(){return [...routes.keys()]},actionNames(){return [...actions.keys()]}
 })
}
if(typeof module!=='undefined')module.exports={createFeatureRegistry};
