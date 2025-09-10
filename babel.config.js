module.exports = {
	sourceType: "unambiguous",
	presets: [
		[
			"@babel/preset-env",
			{
				useBuiltIns: "usage",
				corejs: 3,
			},
		],
		[
			"@babel/preset-typescript",
			{
				isTSX: true,
				allowNamespaces: true,
				allExtensions: true,
				optimizeConstEnums: true,
			},
		],
		[
			"@babel/preset-react",
			{
				pragma: "dom", // default pragma is React.createElement (only in classic runtime)
				pragmaFrag: "DomFrag", // default is React.Fragment (only in classic runtime)
				throwIfNamespace: false, // defaults to true
				runtime: "classic", // defaults to classic
				// "importSource": "custom-jsx-library" // defaults to react (only in automatic runtime)
			},
		],
	],
	plugins: [
		[
			"@babel/plugin-proposal-decorators",
			{ version: "legacy" },
		],
		"babel-plugin-react-compiler",
	],
};
