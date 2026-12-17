// Re-render localized MicroBlocks script PNGs for cocube-learn activity folders.
//
// Run from the gp/ directory, for example:
// ./gp-mac runtime/lib/* loadIDE.gp ../misc/wiki-script-images/renderLocalizedScriptImages.gp - --activityDir /path/to/activity

to startup {
	activityDir = (argumentAfter '--activityDir')
	if (isNil activityDir) {
		printUsageAndExit
	}

	srcLocale = (argumentAfter '--srcLocale')
	if (isNil srcLocale) { srcLocale = 'cn' }

	targetLocales = (argumentsAfter '--targetLocales')
	if (isEmpty targetLocales) {
		targetLocales = (array 'en' 'es')
	}

	scriptScale = (percentArgument '--scriptScale' 200)
	allScriptsScale = (percentArgument '--allScriptsScale' 200)

	srcDir = (join activityDir '/locales/' srcLocale '/files')
	stringTranslations = (readScriptStringTranslations activityDir)

	page = (newPage 1000 600)
	setDevMode page true
	setGlobal 'page' page
	setGlobal 'scale' 1
	setGlobal 'blockScale' 1
	open page true 'MicroBlocks'

	editor = (initialize (new 'MicroBlocksEditor') (emptyProject))
	addPart page editor
	prepareForBatchRender editor
	developerModeChanged editor

	pngReader = (new 'PNGReader')
	for fileName (sorted (listFiles srcDir)) {
		if (shouldRenderScriptPNG fileName) {
			srcPath = (join srcDir '/' fileName)
			pngData = (readFile srcPath true)
			scriptString = (getScriptText pngReader pngData srcPath)
			if (isNil scriptString) {
				print 'Skipping PNG without script:' srcPath
			} else {
				for locale targetLocales {
					dstPath = (join activityDir '/locales/' locale '/files/' fileName)
					print 'Rendering' locale fileName
					setBlockScalePercent editor allScriptsScale
					setExportScale (scriptEditor (scripter editor)) scriptScale
					localizedScriptString = (translateScriptString scriptString stringTranslations locale fileName)
					fixPNGScriptImage editor dstPath localizedScriptString locale
				}
			}
		}
	}

	setLanguage editor 'en'
	exit
}

to printUsageAndExit {
	print 'Missing --activityDir'
	print 'Usage:'
	print './gp-mac runtime/lib/* loadIDE.gp ../misc/wiki-script-images/renderLocalizedScriptImages.gp - --activityDir /path/to/activity [--srcLocale cn] [--targetLocales en es] [--scriptScale 200] [--allScriptsScale 200]'
	exit
}

to readScriptStringTranslations activityDir {
	fileName = (argumentAfter '--scriptStringTranslations')
	if (isNil fileName) {
		if (contains (listFiles activityDir) 'script-string-translations.tsv') {
			fileName = (join activityDir '/script-string-translations.tsv')
		}
	}
	result = (list)
	if (isNil fileName) { return result }

	for line (lines (readFile fileName)) {
		line = (trim line)
		if (and (not ('' == line)) (not (beginsWith line '#'))) {
			fields = (splitWith line (tab))
			if ((count fields) >= 4) {
				add result (array (at fields 1) (at fields 2) (at fields 3) (at fields 4))
			}
		}
	}
	return result
}

to translateScriptString scriptString translations locale fileName {
	result = scriptString
	for rule translations {
		ruleLocale = (at rule 1)
		ruleFileName = (at rule 2)
		if (and (ruleLocale == locale) (or (ruleFileName == '*') (ruleFileName == fileName))) {
			result = (replaceAllString result (at rule 3) (at rule 4))
		}
	}
	return result
}

to replaceAllString source old new {
	if (isNil (findSubstring old source)) { return source }
	return (joinStrings (splitWithString source old) new)
}

to argumentAfter flag {
	i = (indexOf (commandLine) flag)
	if (isNil i) { return nil }
	if ((count (commandLine)) < (i + 1)) { return nil }
	return (at (commandLine) (i + 1))
}

to percentArgument flag defaultValue {
	value = (argumentAfter flag)
	if (isNil value) { return defaultValue }
	return (toInteger value)
}

to argumentsAfter flag {
	result = (list)
	i = (indexOf (commandLine) flag)
	if (isNil i) { return result }
	j = (i + 1)
	while (j <= (count (commandLine))) {
		arg = (at (commandLine) j)
		if (beginsWith arg '--') { return result }
		add result arg
		j += 1
	}
	return result
}

to shouldRenderScriptPNG fileName {
	if (not (endsWith fileName '.png')) { return false }
	return (or
		(beginsWith fileName 'scriptImage')
		(beginsWith fileName 'allScripts')
	)
}

method prepareForBatchRender MicroBlocksEditor {
	newerVersion = nil
	versionCheckOnStartup = false
}

method installLibraryNamed MicroBlocksScripter libName {
	// Desktop batch runs do not have embedded library data, so find libraries on disk.
	if (notNil (libraryNamed mbProject libName)) { return }
	fileName = (findLibraryFileForBatch libName 'Libraries')
	if (isNil fileName) {
		print 'Unknown library:' libName 'fileName:' fileName
		return
	}
	importLibraryFromFile this fileName nil false
}

to findLibraryFileForBatch libName path {
	targetFile = (join libName '.ubl')
	for fileName (listFiles path) {
		if (fileName == targetFile) { return (join path '/' fileName) }
	}
	for dirName (listDirectories path) {
		result = (findLibraryFileForBatch libName (join path '/' dirName))
		if (notNil result) { return result }
	}
	return nil
}
