// The action list (from the layout) and a page's allowed ids can arrive in either order, so rebuild flags on both.
function toFlags(actions, ids) {
  return Object.fromEntries(actions.filter(a => ids.includes(a.id)).map(a => [`allow${a.initial}`, true]))
}

export default {
  setCompanyInfo: (state, company) => {
    state.companyName = company?.name ?? ''
  },
  setAction: (state, actions) => {
    state.action = actions
    state.authorization = toFlags(actions, state.allowedActionIds)
  },
  setAuth: (state, ids) => {
    state.allowedActionIds = ids
    state.authorization = toFlags(state.action, ids)
  }
}
